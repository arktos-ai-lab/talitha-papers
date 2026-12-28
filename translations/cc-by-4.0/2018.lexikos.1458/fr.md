> Machine translation (fr) of "Corpus-driven Bantu Lexicography Part 2: Lemmatisation and Rulers for Lusoga" by Gilles-Maurice de Schryver, Minah Nabirye, https://lexikos.journals.ac.za/pub/article/view/1458, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Lexicographie bantoue axée sur le corpus Partie 2: Lemmatisation et règles pour Lusoga

Gilles-Maurice de Schryver, Minah Nabirye

**Affiliations**  
Gilles-Maurice de Schryver, BantUGent, Department of Languages and  
Cultures, Ghent University, Ghent, Belgium; and  
Department of African Languages, University of Pretoria, Pretoria, South  
Africa ()  
and  
Minah Nabirye, BantUGent, Department of Languages and Cultures, Ghent  
University, Ghent, Belgium; and  
Department of Teacher Education and Development Studies, Kyambogo  
University, Kampala, Uganda ()

## Résumé

Cet article est le deuxième d’une trilogie qui traite de la lexicographie bantoue axée sur les corpus, illustrée pour Lusoga. L'accent est mis ici sur la macrostructure et en particulier sur la construction d'une liste de fréquences lemmatisées directement au sein d'un système de rédaction de dictionnaires. Le code de programmation pour les parties de la lemmatisation pouvant être automatisées est inclus en annexe. Un deuxième focus est sur les règles intégrées pour les parties du discours et les règles alphabétiques, pour lesquelles il est montré comment elles peuvent être utilisées pour planifier la compilation réelle des entrées du dictionnaire.

## Mots-clés

BANTU, LUSOGA, LEXICOGRAPHIE DE CORPUS, LEMMATISATION, LISTE DE FREQUENCE LEMMATISEE, REGLE DE CATEGORIE GRAMMATICALE, REGLE ALPHABETIQUE, REGLE LEXICOGRAPHIQUE MULTIDIMENSIONNELLE, PLANIFICATION DE DICTIONNAIRE, SYSTEME DE REDACTION DE DICTIONNAIRE, TLEX, TSHWANELEX

Obufunze: Omutengeso gw'eitu ogukozesebwa mu namawanika w'ennimi dha Bantu. Ekitundu 2: Okugelaagelania eigambowaziso n'enta dha namugelo waalyo mu walifu w'Olusoga. Olupapula luno n'olwo'kubili mu nteeko y'okulaga omusomo gw'omutengeso gw'eitu ogukozesebwa mu namawanika w'ennimi dha Bantu ogulaga omulimu ogw'akolebwa ku Lusoga. Mu lupapula luno eisila liteebwa ku muteeko gw'omutindiigo okusingila ilala ku kuzimba olukalala lwa namungi w'ebigambowazo mu muteeko ogukozesebwa okuwandiika amawanika. Namugelo w'okutegekuza ebitundu by'okugambowaza ebisobola okuba mu mbeela ya kaneetindiigo bilagibwa mu kikugilo. Eisila ely'okubili lili ku mbu dh'ebigambo edh'ennimbyo n'engeli ye dhilagibwa mu nsengeka ya walifu ng'olupapula luno kwe lusinziila okuwa endowooza ekoba nti ebintu bino ebibili bisobola okukozesebwa okutaawo omusingi gw'okwingiza ebigambo mu iwanika.

Ebigambo ebikulu: BANTU, LUSOGA, EITU LY'ANAMAWAIKA, OKUGAMBOWAZA, OLUKALALA LWA NAMUNGI W'EBIGAMBOWAZO, ENNEYOLEKA Y'EMBU, ENNEYOLEKA YA WALIFU, OMUTENGO GW'ENNEYOLEKA YA NAMAWANIKA, ENTEGEKA Y'EIWANIKA, ENGELI EDHIKOZESEBWA OKUWANDIIKA AMAWANIKA, TLEX, TSHWANELEX

## 1. Objectif de la présente étude

Cet article traite de l'utilisation des corpus pour lancer avec succès des projets de dictionnaires en langues bantoues. Compte tenu de la distinction lexicographique traditionnelle entre le niveau macrostructural et le niveau microstructural, cela signifie donc que la présente étude se concentrera sur la conception de la macrostructure d'un dictionnaire en langue bantoue, dont Lusoga servira d'exemple. La référence majeure pour toutes les questions macrostructurales basées sur le corpus dans la lexicographie bantoue est de Schryver et Prinsloo (2000). Un an plus tard, de Schryver et Prinsloo (2001) ont examiné la différence entre les conceptions basées sur l'intuition et celles basées sur le corpus de diverses listes de signes-lemmes, telles que trouvées dans et pour les dictionnaires du sotho du nord. Alors qu'une seule étude sur la façon d'établir la macrostructure d'un dictionnaire peut suffire pour une langue bantoue à écriture disjunctive comme le sotho du Nord, beaucoup plus de conseils sont certainement nécessaires pour les langues à écriture conjonctive. 1 À ce jour, il semble n'y avoir qu'une seule étude publiée de ce genre pour le Ndebele méridional (de Schryver 2003). Dans notre étude de cas pour le lusoga ci-dessous, qui est basée sur Nabirye (2016), nous développerons davantage les propositions de l'étude de 2003, et offrirons en effet une méthode pratique qui peut être réalisée directement dans un système de rédaction de dictionnaires. Le code de programmation nécessaire pour le regroupement de tous les membres de chaque lemme, ainsi que pour la sommation des fréquences sous-jacentes du corpus et le calcul des bandes de fréquences, sera présenté dans des addenda.

Comme objectif supplémentaire, nous voudrons découvrir les relations entre les listes de fréquences lemmatisées des langues bantoues conjonctives et leurs homologues non lemmatisées. Alors que les listes de fréquences lemmatisées et non lemmatisées peuvent être presque identiques pour une langue bantoue disjonctive comme le sotho septentrional (Prinsloo et de Schryver 2007), ce n’est certainement pas le cas pour une conjonctive comme le lusoga. Cette partie de l'étude nécessitera inévitablement la prise en compte de deux types de règles : les 'règles des parties du discours' et les 'règles alphabétiques' (ou 'règles lexicographiques multidimensionnelles') (de Schryver 2013). Afin de mettre nos résultats en perspective, des comparaisons seront en outre faites avec des données comparables fraîchement tirées de l’Oxford Bilingual School Dictionary: Zulu and English (de Schryver 2010a).

## 2. Lemmatisation automatisée vs. manuelle et semi-manuelle

Comment commence-t-on à analyser un corpus dans le but de compiler un dictionnaire de la langue couverte par ce corpus? Les lexicographes modernes voudront commencer par une liste de fréquences lemmatisées dérivée de ce corpus, avec laquelle ils pourront s'atteler à la construction de la macrostructure de leurs dictionnaires. Un bon point d'entrée pour le concept de lemmatisation dans le domaine de la linguistique computationnelle et des corpus reste celui de Kilgarriff:

Par 'lemmatisé', nous entendons deux choses. Premièrement, pour le verbe aim, le décompte prendra en compte toutes les occurrences de aim, aims, aiming, aimed ; et deuxièmement, il exclura toutes les occurrences non verbales, de sorte que le nom aim et aims ne seront pas comptés. Le décompte portera uniquement sur les instances verbales de l'une des quatre formes. (Kilgarriff 1997: 139)

En d'autres termes, l'idée est de prendre une liste de mots orthographiques, chacun avec sa fréquence de type comptée dans un corpus, et de transformer cette liste en son homologue lemmatisé, maintenant avec des fréquences sommées et une partie du discours pour chaque lemme. Le résultat est ce que l'on appelle une 'liste de fréquences lemmatisées'.

Alors que des lemmatiseurs automatiques capables de traiter des données de corpus brutes peuvent être disponibles pour plusieurs des principales langues du monde, aucun logiciel de ce type n'a bien sûr été écrit pour le lusoga. En réalité, pour les langues bantoues dans leur ensemble, seul le swahili a été doté d'outils fonctionnels pour cette tâche, par Hurskainen (1992, 2016) qui utilise une approche basée sur des règles, et par l'équipe AfLaT (De Pauw et al. 2006) qui utilise une approche basée sur les données. L’équipe AfLaT a également développé de petits systèmes d’étiquetage des parties du discours basés sur les données pour le sotho du Nord, le zoulou et le Cilubà (De Pauw et al. 2012), tandis qu’une équipe de l’Université d’Afrique du Sud (UNISA) a construit des analyseurs morphologiques à états finis à large couverture pour le xhosa, le swazi et le ndebele du Sud (Bosch et al. 2008) en adaptant un prototype d’analyseur morphologique existant pour le zoulou (Bosch et Pretorius 2003, 2004).

Dans son mémoire de maîtrise, de Schryver (1999 : 118-129) a proposé une approche peu ambitieuse et entièrement manuelle pour la tâche de lemmatisation d'une langue bantoue, qu'il a appliquée avec succès au Cilubà pour la compilation d'un ensemble de dictionnaires bilingues Cilubà-néerlandais (de Schryver et Kabuta 1997, 1998). Son hypothèse de base était qu'il n'est pas nécessaire de lemmatiser un corpus entier, car seules les formes de mots orthographiques fréquentes sont nécessaires comme signes de lemmes dans un dictionnaire de langue générale. En tenant compte de la distribution Zipfienne des fréquences de corpus (Zipf 1935, Kilgarriff 1997 : 136-137), il est en effet clair que les formes lemmatisées des mots orthographiques de faible fréquence et des hapaxes ne font guère une différence dans ce qui est fréquent. De Schryver a expliqué son approche comme suit, après avoir utilisé WordSmith Tools (Scott 1996-2018) pour calculer la fréquence de tous les mots orthographiques dans un corpus de 300 000 mots de Cilubà:

[...] nous avons simplement passé en revue les 1 000 premiers éléments de la sortie [de WordSmith Tools, classés par ordre décroissant de fréquence] et les avons lemmatisés « à la main ». Pour les noms, cela signifiait que, lorsque nous rencontrions une forme singulière, nous ajoutions la fréquence de la forme plurielle (ou vice versa), le cas échéant. Pour les verbes, cela signifiait que nous gardions une trace des verbes que nous avions déjà rencontrés et que nous ajoutions la fréquence de chaque «forme conjuguée» que nous avons rencontrée par la suite. Aussi, pour les verbes très fréquents, nous avons rassemblé les fréquences de tout le paradigme. En plus de cette « véritable lemmatisation », nous avons regroupé des orthographes divergentes — et ce pour toutes les catégories grammaticales possibles. (de Schryver 1999: 125)

Pour passer d'une liste de fréquences lemmatisées à la macrostructure réelle, de Schryver (1999 : 127-128) a en outre stipulé que les signes de lemmes candidats devaient apparaître « dans une variété suffisante de sources » (Sinclair 1995 : ix), ou comme l'a formulé Knowles :

[...] un mot doit apparaître uniformément dans un grand nombre de sous-échantillons stratifiés plutôt qu'excessivement souvent dans un petit nombre d'entre eux, étant donné que ces deux cas très différents pourraient présenter des fréquences 'total-corpus' identiques. (Knowles 1983: 188)

Enfin, et en imitation de Kilgarriff (1997), de Schryver (1999: 150-152) a également marqué les signes de lemmes fréquents dans son dictionnaire, en utilisant trois bandes de fréquence qui avaient été directement dérivées des rangs supérieurs tels qu'ils apparaissaient dans sa liste de fréquence lemmatisée.

Dans de Schryver (2003), il a été suggéré d'utiliser la puissance d'un tableur pour la même tâche, ce qui a été illustré pour le ndebele du sud. Dans ce dernier article, une méthodologie en quatre étapes a été introduite pour passer d'un corpus brut (c'est-à-dire un corpus sans annotations linguistiques) à une liste de fréquences lemmatisées (c'est-à-dire la liste des formes de citation de dictionnaire candidates ainsi que les fréquences additionnées, ordonnées de la plus fréquente à la moins fréquente). Les étapes elles-mêmes ont été résumées comme suit:

À l'étape 1, les mots de fréquence élevée sont extraits d'un corpus de texte courant. Cette étape peut être réalisée avec des logiciels de requête de corpus polyvalents tels que WordSmith Tools. À l'étape 2, les formes de citation du dictionnaire sont isolées de chacun des éléments de fréquence élevée ; à l'étape 3, les formes de citation du dictionnaire qui sont égales ainsi que leurs fréquences correspondantes sont regroupées ; et à l'étape 4, des bandes de fréquence sont ajoutées à la liste des signes de lemmes. Les étapes 2 à 4 peuvent être facilement réalisées avec des logiciels de tableur tels que Microsoft Excel. (de Schryver 2003: 22-23)

Observez que dans cette méthodologie en quatre étapes, les parties du discours n’ont pas été prises en compte, comme elles auraient dû l’être. Cette 'erreur' 2 a été corrigée dans la méthode à expliquer maintenant.

Au cours des années suivantes, l'utilisation de logiciels de tableur a évolué vers l'utilisation de l'application dictionnaire TshwaneLex (TLex) (Joffe et de Schryver 2002–18) pour réaliser les étapes 2 à 4. Lors de l'utilisation de TLex pour lemmatiser des données de corpus, les mots orthographiques ainsi que leurs fréquences et leur répartition dans les textes du corpus constituent l'entrée, tandis que la sortie consiste en les signes de lemme, avec les fréquences, les parties du discours, les rangs et les bandes de fréquence, et, éventuellement, les significations principales. En effet, les parties bantou-anglais des dictionnaires scolaires pour le sotho du Nord, le zoulou et le xhosa publiés par Oxford University Press Southern Africa (OUPSA) (de Schryver 2007, 2010a, de Schryver et Reynolds 2014) ont toutes utilisé TLex pour élaborer la macrostructure selon ces principes. 3

Même si une analyse approfondie a été menée sur la compilation du dictionnaire scolaire OUPSA Zulu, la création de sa macrostructure n'a pas été discutée dans le cadre de cette analyse : « Détailler comment la liste des lemmes Zulu a été créée nécessiterait au moins un autre traitement de la longueur d'un article » (de Schryver 2010b : 166). En expliquant comment les étapes 2 à 4 peuvent être réalisées dans TLex dans l'article présent (comme cela sera fait dans §3 ci-dessous), nous aurons (enfin) commencé à traiter de cette question dans la littérature scientifique de notre discipline.

## 3. Du corpus à la liste de fréquences lemmatisées

Comme on l'a vu dans la première partie de cette série de trois articles, un corpus de Lusoga de 1,7 million de mots (tokens) contient environ 200 000 mots orthographiquement différents (types), et ce sont ces derniers qui doivent être lemmatisés. Deux cent mille mots sont encore trop nombreux pour être examinés manuellement, donc, comme substitut, l'idée est à nouveau de travailler uniquement avec les mots orthographiques les plus fréquents, et ainsi de lemmatiser uniquement cette section supérieure. En termes pratiques, on choisit une fréquence de coupure, et on se concentre sur tous les types avec une fréquence supérieure ou égale à ce seuil. Nous avons décidé de travailler sur environ 10 000 types, ce qui correspondait à une fréquence de coupure de 12 dans le corpus de Lusoga de 1,7 million de mots.

En lemmatisant les 10 000 mots orthographiques les plus fréquents dans un corpus Lusoga, tous les mots courants de la langue seront connus : chacun aura reçu une étiquette de catégorie grammaticale, ainsi qu'une fréquence relative (et dans l'approche qui sera suggérée, également une brève signification). Le terme mot a été placé entre guillemets, car nous nous référons ici à la composante connue des linguistes informatiques comme le lemme, des dictionnaireurs comme la forme de citation du dictionnaire, des métalexicographes comme le signe de lemme, et des bantouistes très probablement comme la racine.

Le corpus complet de 1,7 million de mots en Lusoga a été chargé dans WordSmith Tools, et avec son outil WordList, une liste de mots de tous les mots orthographiques du corpus, ainsi que leurs fréquences respectives et le nombre de fichiers dans lesquels chaque mot orthographique apparaît, a été générée. Cette information a été importée dans TLex, en utilisant sa fonction d'importation. L'approche à partir de ce moment a été de descendre la liste de fréquences dans TLex, jusqu'à la fréquence 12, et d'ajouter pour chaque mot orthographique ce qui suit : la forme lemmatisée, la catégorie grammaticale, et une brève signification — tous dans des emplacements dédiés dans le système d'écriture de dictionnaire. Les différences d'orthographe ont été prises en charge à la volée, car une orthographe uniforme a été recherchée dans le champ du lemme. Voir la Figure 1 pour une capture d'écran de la première étape : la forme orthographique du corpus est en bleu foncé au début de chaque entrée ; la forme lemmatisée suit en noir et entre crochets ; la catégorie grammaticale est en rose et en italique ; la/les brève(s) signification(s) du lemme est/sont en vert ; la fréquence de la forme orthographique est en rouge et en italique précédée de 'freq.' ; le rang est en bleu clair et précédé de 'rank' ; et le nombre de fichiers dans lesquels la forme orthographique a été trouvée est en noir précédé d'un hashtag et du mot 'texts'.

Au fur et à mesure que nous avancions dans la liste des fréquences, 4 l'outil de fanouts de TLex nous a permis de prévisualiser ces formes non-lemmatisées qui seraient finalement rassemblées sous un seul lemme. Dans la DTD (i.e., Document Type Definition (Joffe et de Schryver 2005)) on peut en fait choisir quel champ utiliser pour cela, typiquement le champ pour les TE (i.e., les équivalents de traduction), mais parfois utiliser le champ lemma pour les fanouts est aussi pratique. Cela est fait dans la Figure 2. Indépendamment de celui qui est utilisé pour les fanouts, lors de la lemmatisation réelle, le logiciel devra prendre en compte le lemme en combinaison avec la partie du discours.

p06-01.png

Figure 1 : Lemmatisation du corpus Lusoga de 1,7 million de mots dans TLex : descente de la liste de fréquence non lemmatisée

Dans la Figure 2, nous sommes revenus à la forme infinitive pour le verbe « venir ». Toutes les autres entrées où nous avons ajouté -idha en tant que lemme sont automatiquement rassemblées par l'outil fanouts. Ce sont tous des verbes, et ils seront en effet tous fusionnés en un seul -idha, et leurs fréquences respectives seront toutes additionnées.

p06-02.png

Figure 2: Lemmatisation du corpus Lusoga de 1,7 million de mots dans TLex: l’outil fanouts rassemble toutes les entrées avec le même lemme

Comparez cela avec le matériel présenté dans la Figure 3, où les formes orthographiques avec -kazi comme lemme sont rassemblées. Étant donné qu'il existe à la fois des formes nominales et adjectivales, ces deux classes de mots devront être maintenues séparées l'une de l'autre lorsque le matériel sera finalement fusionné.

p07-01.png

Figure 3 : Lemmatisation du corpus Lusoga de 1,7 million de mots dans TLex : la combinaison « lemme & catégorie grammaticale » sera à terme utilisée pour regrouper les formes apparentées

La figure 2 illustre que des notes pourraient également être attachées à toute entrée ; visibles en orange et entre accolades. La figure 3 illustre un autre aspect, à savoir que pour les ensembles de classes fermées tels que les pronoms et les adjectifs, toutes les formes dans lesquelles les radicaux respectifs sont apparus dans le corpus Lusoga de 1,7 million ont été prises en compte, et pas seulement celles avec une fréquence d'au moins 12. Cela pourrait simplement être réalisé en effectuant des recherches par champ dans l'ensemble de la base de données TLex, étant donné que la liste de mots complète avait été importée. Ce changement d'approche a signifié que les fréquences des signes de lemmes résultants de ces éléments de classes fermées ont été légèrement augmentées. Il s'agissait d'un compromis, mais avec l'avantage que l'image complète devenait disponible pour chacun de ces éléments de classes fermées. 5

Il ressort implicitement de la figure 3, au vu des numéros d'homonymes en exposant, que de nombreuses entrées ont dû être divisées en deux parties ou plus, généralement parce qu'elles pouvaient être assignées à différentes catégories grammaticales et/ou parce qu'elles avaient des équivalents de traduction sans rapport. De telles entrées ont été dupliquées, et leurs fréquences ont été redistribuées sur la base d'un échantillon rapide et grossier de corpus. 6 Dans la figure 3, omukazi 1 (non représenté) est le nom 'femme; épouse'.

Cette phase de lemmatisation nous a pris environ un mois. Un total de 10 318 éléments ont finalement été étiquetés, 7 ce qui correspond à un peu plus de 5% des types dans le corpus Lusoga de 1,7 million, mais cela correspond également à bien plus de 80% des jetons. Quatre-vingts pour cent des formes de mots dans le corpus Lusoga de 1,7 million de mots ont donc été vues en ne regardant que 5% de celui-ci.

Trois scripts Lua ont ensuite été écrits qui s'exécutent dans TLex pour effectuer la lemmatisation: (i) pour rapprocher les paires "lemme – partie du discours", voir Addendum 1; (ii) pour additionner les fréquences de tous les membres de chacune de ces paires et calculer les nouveaux rangs, voir Addendum 2; et (iii) pour utiliser ces derniers rangs pour regrouper les signes de lemme en bandes de fréquences, voir Addendum 3. Une section aléatoire du résultat, les rangs 500 à 510, est résumée dans le tableau 1.

Tableau 1: Liste de fréquences lemmatisées pour Lusoga, rangs 500-510, dérivée des 10 000 premiers types du corpus Lusoga de 1,7 million de mots

p08-01.png

Concernant ces trois scripts Lua, il est important de souligner qu'ils peuvent être réexécutés à tout moment, avec des données changeantes, même (aussi !) pendant la compilation effective d'un dictionnaire, jusqu'au tout dernier jour de la préparation d'un dictionnaire effectif. Plus précisément, en ce qui concerne le troisième script Lua, celui qui ajoute les bandes de fréquence, il est en outre trivial de modifier les valeurs, qui sont ici définies pour marquer les 500 signes de lemme les plus fréquents avec ①, les 500 suivants avec ②, les 500 suivants avec ③, et aucun symbole pour le reste.

Le tableau 1, qui résume les données (déjà) dans TLex, peut également être considéré comme le pack de départ d'un dictionnaire (bilingue) Lusoga. Cela, bien sûr, n'est pas un hasard.

Pour développer davantage le potentiel de ce matériel, les deux sections suivantes (§4 et §5) sont structurées de la même manière, sur la base du fait que la liste de fréquences lemmatisées qui a été construite directement avec et dans TLex intègre à la fois des données sur les parties du discours et des informations alphabétiques: d'abord, un type de règle est introduit théoriquement; ensuite, une règle pratique est construite pour le lusoga; suivie d'une comparaison avec une règle équivalente pour le zoulou; se terminant par l'utilisation d'une telle règle dans la planification de la compilation réelle d'un futur dictionnaire (bilingue) lusoga.

## 4. De la liste de fréquences lemmatisées aux distributions par partie du discours

## 4.1 Règles des parties du discours

Comme l'a montré de Schryver (2013), la taille relative de chaque classe de mots ne constitue pas un pourcentage fixe à travers les corpus d'une même langue. Intuitivement, il est clair qu'un grand corpus de langue générale contiendra proportionnellement plus de noms et de verbes qu'un plus petit (Hanks 2001). Il s'avère que la tendance est asymptotique, et à partir de quelques milliers d'éléments, on obtient une bonne idée de la direction de la distribution des différentes classes de mots. Cela peut être illustré avec des données tirées de la version non lemmatisée du British National Corpus de 100 millions de mots (BNC 1994–2018), comme le montre la Figure 4.

p09-01.png

Figure 4 : Distribution des catégories grammaticales des 7 000+ types les plus fréquents dans le corpus British National non lemmatisé de 100 millions de mots [tirée de de Schryver (2013 : 1387)]

En ce qui concerne les données de la figure 4, de Schryver fait valoir:

On peut clairement déduire de ce graphique que les mots de fonction et les verbes dominent les rangs les plus fréquents dans un corpus anglais. Le pourcentage de noms augmente régulièrement à mesure que l'on descend dans la liste des fréquences. Au-delà du rang 1 000, le pourcentage global des noms est déjà de 40 %, celui des verbes de 20 %, tandis que les mots de fonction ont diminué à 16 % du total (alors qu'ils représentaient encore environ les deux tiers au rang 100). [...] L'attribution aux noms au-delà du rang 7 000 [...] se situe à 52 %, celle aux verbes a augmenté à 22 %, tandis que les mots de fonction ont diminué à seulement 4 % du total. Ces graphiques peuvent être étendus à n'importe quel rang, tandis que le même type de calculs peut bien sûr également être effectué sur des listes de fréquences lemmatisées, avec des résultats similaires. (de Schryver 2013: 1386-1388)

Ce qu'il est important de retenir, c'est qu'il existe autant de règles de catégorie grammaticale qu'il y a de signes de lemmes dans un dictionnaire; chaque dictionnaire a une distribution différente. En effet, en consultant n'importe quel rang dans un graphe comme la Figure 4, on obtient une règle de catégorie grammaticale différente.

## 4.2 Vers une règle de partie de discours pour Lusoga

La distribution des principales parties du discours dans la liste de fréquences lemmatisées dérivée de la section supérieure du corpus Lusoga de 1,7 million de mots est présentée au tableau 2 et à la figure 5.

Tableau 2 : Statistiques sur la distribution des catégories grammaticales dans la liste de fréquence lemmatisée dérivée des 10 000 types les plus fréquents du corpus Lusoga de 1,7 million de mots

p10-01.png

Comme on peut le voir, la catégorie grammaticale principale du lusoga est le nom, qui représente 57 % de tous les signes de lemmes. La deuxième partie du discours la plus fréquente est le verbe, couvrant 26%. Les noms et les verbes constituent un impressionnant 83 % de tous les signes de lemmes en lusoga. Le troisième groupe le plus fréquent est celui des divers pronoms (4 % du total), suivi des quantifieurs (3 %), des adjectifs (3 %) et des locatifs (2 %). Les 5 % restants sont constitués de connectifs (2 %), d’interjections (1 %), d’idéophones (1 %) et d’adverbes (1 %). Une comparaison avec les valeurs présentées dans la Figure 4 est tentante, mais se heurte à au moins deux problèmes.

p11-01.png

Figure 5: Diagramme circulaire montrant la distribution des parties du discours dans la liste de fréquences lemmatisées dérivée des 10 000 premiers types dans le corpus Lusoga de 1,7 million de mots

Le premier défi est que les distributions entre les langues appartenant à deux familles linguistiques très différentes sont comparées. Néanmoins, du côté droit du graphique vu dans la Figure 4, les noms et les verbes constituent déjà 74 % du total en anglais. Le deuxième défi est qu'une distribution non lemmatisée est comparée à une distribution lemmatisée. En effet, comme on peut le voir dans le tableau 3, les 10 318 formes orthographiques non lemmatisées les plus fréquentes (qui incluent certaines formes moins fréquentes des parties du discours de classe fermée), tirées du corpus Lusoga de 1,7 million de mots, ont donné une liste de fréquences lemmatisées de seulement 4 250 éléments.

Tableau 3: Statistiques pour la distribution des parties du discours dans les listes de fréquences non lemmatisées vs lemmatisées dérivées des 10 000 premiers types dans le corpus Lusoga de 1,7 million de mots

p11-02.png

Exprimé en pourcentage du total, trois catégories voient surtout leur allocation changer drastiquement après la lemmatisation. Alors que les verbes constituent 43 % de tous les types orthographiques les plus fréquents dans ce corpus en Lusoga, ils ne représentent plus que 26 % après la lemmatisation. Les noms font l'inverse : ils constituent 35 % de tous les types orthographiques les plus fréquents, mais atteignent un impressionnant 57 % après la lemmatisation. Les adjectifs passent de près de 11% à environ 3%. Les distributions des parties du discours non lemmatisées et lemmatisées sont donc différentes, comme le montrent graphiquement les figures 6 et 7. 8

p12-01.png

Figure 6 : Règle de catégorie grammaticale pour la liste de fréquence non lemmatisée dérivée des 10 000 types les plus fréquents dans le corpus Lusoga de 1,7 million de mots

p12-02.png

Figure 7 : Règle de catégorie grammaticale pour la liste de fréquence lemmatisée dérivée des 10 000 types les plus fréquents dans le corpus Lusoga de 1,7 million de mots

## 4.3 Comparaison des règles de catégories grammaticales pour le Lusoga et le Zoulou

Afin de juger si les données présentées dans le Tableau 2 et la Figure 5 sont plausibles, il est instructif de comparer la distribution des catégories grammaticales des signes de lemmes en Lusoga avec celle du zoulou, telle que décrite dans la mini-grammaire du zoulou basée sur le corpus incluse dans le Oxford Bilingual School Dictionary: Zulu and English (de Schryver 2010a: S13-S26) et résumée dans la Figure 8. Du côté zoulou-anglais, ce dictionnaire contient environ 5 000 signes de lemmes (qui ont été dérivés de la section supérieure d'un corpus zoulou général de 7,5 millions de mots + 1 million de mots de manuels). Cet ordre de grandeur permet des comparaisons avec les 4 250 formes lemmatisées qui ont été obtenues pour Lusoga. Bien qu'il existe des différences dans l'approche de la lemmatisation entre les deux langues, et même des différences dans la catégorisation et la dénomination des classes de mots, l'image globale du zoulou peut être comparée à celle du lusoga. À ce stade, on se rend compte que les deux distributions sont en effet assez similaires, en particulier en ce qui concerne les noms, avec une allocation de 57% en lusoga contre 58% en zoulou. Cependant, on remarque qu'il semble y avoir un nombre exceptionnellement élevé de verbes en lusoga (26 %) par rapport aux verbes en zoulou (16 %).

p13-01.png

Figure 8 : Distribution des catégories grammaticales des lemmes dans un dictionnaire du zoulou basé sur un corpus dérivé des principaux types d'un corpus général de 7,5 millions de mots et d'un corpus de manuels scolaires de 1 million de mots en zoulou [adapté de de Schryver (2010a : S15)]

Dans ces distributions, il y a environ dix parties principales du discours ('principales', car il y a aussi un certain nombre de sous-types) pour le lusoga et le zoulou, mais cela aurait pu être très différent. Le dictionnaire monolingue zoulou complété par la Zulu National Lexicography Unit (Mbatha 2006), par exemple, utilise seulement quatre parties du discours, suivant les notions exposées dans la thèse de doctorat de Nkabinde (1975). Étant donné que le dictionnaire scolaire zoulou de l'OUPSA était destiné à être aussi convivial que possible, une réduction aussi drastique des classes de mots n'a pas été envisagée. Il en va de même pour notre décision concernant les classes de mots en Lusoga.

## 4.4 Utilisation d'une règle de catégorie grammaticale pour le Lusoga dans la planification de dictionnaire

En utilisant les dénombrements réels, les figures 6 et 7 peuvent également être représentées comme les figures 9 et 10 respectivement. Parmi les deux règles de catégorie grammaticale, celle qui est lemmatisée est la plus utile pour soutenir la création de dictionnaires, d'où la Figure 10. Le choix de lemmatiser les 10 000 mots orthographiques les plus fréquents à partir du corpus Lusoga de 1,7 million de mots a été fait dans une tentative d'arriver à une liste de 4 000 à 5 000 signes de lemmes candidats ; nous avons obtenu 4 250. S’il est conçu de la même manière que les dictionnaires scolaires bilingues de l’OUPSA, il faut également laisser de la place pour l’inclusion de vocabulaire spécialisé dans la macrostructure, qui doit être extrait d’un corpus spécialisé distinct et construit à cet effet. Pour le zoulou, voir de Schryver (2010b : 169), un concept basé sur le précédent de Schryver et Prinsloo (2003), où il a été exemplifié pour l'afrikaans. Fondamentalement, la règle des catégories grammaticales en lusoga que l'on voit dans la Figure 10 nous dit que pour un dictionnaire lusoga d'environ 5 000 signes de lemme, il devrait y avoir 2 440 noms, 1 113 verbes, etc., jusqu'à 49 idéophones et 35 adverbes tirés de la langue générale.

p14-01.png

Figure 9: Nombres par partie du discours dans la liste de fréquences non lemmatisées dérivée des 10 000 premiers types dans le corpus Lusoga de 1,7 million de mots

p14-02.png

Figure 10: Nombres par partie du discours dans la liste de fréquences lemmatisées dérivée des 10 000 premiers types dans le corpus de 1,7 million de mots lusoga

Connaître la taille (approximative) de chaque classe de mots à l'avance aide vraiment à planifier le travail de dictionnaire réel: des morceaux équivalents et comparables des données peuvent par exemple être distribués à différents membres de l'équipe, des extrapolations de temps pour le travail total impliqué peuvent être basées sur des échantillons qui ont été compilés pour les différentes classes de mots, et la création de dictionnaire elle-même peut être organisée et procéder 'par classe de mots'. Ce dernier s'est avéré être un concept extrêmement important en lexicographie bantoue, et peut être repéré dans la littérature à partir des titres d'articles qui font référence à la formule 'la lemmatisation de' (de Schryver et al. 2004 : 37). En prenant le zoulou comme exemple, la lemmatisation des noms (Mpungose 1998, Prinsloo 2011), des verbes (Prinsloo 2011), des adjectifs (de Schryver 2008b), des pronoms (de Schryver 2008a, de Schryver et Wilkes 2008) et des idéophones (de Schryver 2009) a fait l’objet d’études lexicographiques dédiées, tout comme le traitement du vocabulaire terminologique (Khumalo 2015) et culturel (Prinsloo et Bosch 2012).

Beaucoup de problèmes dans la lexicographie bantoue dépendent de la partie du discours et nécessitent des solutions uniques qui sont différentes d'une partie du discours à l'autre.

Travailler à travers des lots d'une seule classe de mots lors de la compilation réelle du dictionnaire présente donc de nombreux avantages. Dans un système de rédaction de dictionnaires comme TLex, cela est d’ailleurs entièrement supporté : les balises de partie du discours qui ont été attachées aux signes de lemme candidats après la lemmatisation (cf. §3) peuvent d’abord être utilisées pour isoler chaque classe de mots en tant que groupe à l’aide de l’outil Filtre, et ce sous-ensemble de données peut ensuite être combiné avec d’autres paramètres de filtre pour permettre une compilation de dictionnaire ciblée.

## 5. De la liste de fréquences lemmatisées aux distributions alphabétiques

## 5.1 Règles alphabétiques (ou « règles lexicographiques multidimensionnelles »)

Certains dictionnaires imprimés possèdent un index à onglets par catégorie alphabétique, soit découpé physiquement dans les pages, soit peint directement sur la surface de la tranche, indiquant la progression des différentes catégories alphabétiques, souvent sous forme échelonnée. Une règle alphabétique est exactement cela: un instrument qui représente l'allocation relative à chaque tronçon de l'alphabet. En tant que concept métalexicographique, de telles règles ont été introduites pour la première fois pour l'afrikaans (Prinsloo et de Schryver 2002a, 2003, de Schryver 2005, Prinsloo 2010, Taljard et al. 2017) et ensuite conçues pour toutes les autres langues officielles sud-africaines (de Schryver 2003, Prinsloo 2004, Prinsloo et de Schryver 2005, 2007). 9 Ces règles peuvent être construites à partir de données de dictionnaire, de données de corpus ou des deux. Elles peuvent également être construites pour refléter la langue générale, ou bien un domaine spécialisé spécifique de la langue. Contrairement à une règle de partie du discours, une règle alphabétique ne varie pas avec la taille du corpus ou du dictionnaire. La série de pourcentages par partie de l'alphabet, par exemple par catégorie alphabétique, est très stable, et la seule différence que l'on observe est entre ses versions lemmatisées et non lemmatisées.

Initialement un « instrument de mesure », il est rapidement apparu qu'une règle de ce type est également un « instrument d'évaluation », ainsi qu'un « instrument de prédiction », et en fin de compte même un « instrument de gestion » (de Schryver 2013). Compte tenu des nombreuses façons dont elles peuvent être utilisées, de telles règles ont également été appelées « règles lexicographiques multidimensionnelles ». Parmi les diverses utilisations, celle qui nous intéresse dans la présente contribution est comme un instrument de prédiction, plus précisément dans le but de prédire les caractéristiques de la compilation d'un nouveau dictionnaire Lusoga.

## 5.2 Vers une règle alphabétique pour le Lusoga

À partir de tous les types du corpus Lusoga complet de 1,7 million de mots, ainsi que des listes de fréquences lemmatisées et non lemmatisées dérivées des 10 000 premiers types (cf. §3), on peut directement dériver les données présentées dans le tableau 4. Les trois séries de pourcentages représentent des règles alphabétiques de langue générale, et ce dans deux environnements non lemmatisés et un environnement lemmatisé respectivement.

En comparant les trois distributions entre elles, il est clair qu'il existe une bonne corrélation entre les deux distributions non lemmatisées, mais aucune corrélation entre l'une ou l'autre des distributions non lemmatisées et la distribution lemmatisée. 10

Tableau 4 : Statistiques sur la distribution des catégories alphabétiques dans le corpus Lusoga de 1,7 million de mots ainsi que les listes de fréquences non lemmatisées et lemmatisées dérivées des 10 000 premiers types

p16-01.png

La seule règle alphabétique pertinente pour le travail lexicographique d’une langue bantoue est évidemment la règle lemmatisée, sauf peut-être dans les rares cas où les mots orthographiques complets sont présentés comme des signes de lemme, y compris pour tous les verbes, comme cela a été fait pour un dictionnaire expérimental en ligne de swahili (Hillewaert et de Schryver 2004). Par conséquent, 'la' règle alphabétique pour Lusoga est comme indiqué dans la Figure 11. 11

p17-01.png

Figure 11: Règle alphabétique de langue générale basée sur la liste de fréquences lemmatisées dérivée des 10 000 principaux types dans le corpus de Lusoga de 1,7 million

## 5.3 Comparaison des règles alphabétiques pour le Lusoga et le Zoulou

La règle alphabétique pour le lusoga peut être comparée à la règle alphabétique pour le zoulou qui a été utilisée pour le dictionnaire scolaire zoulou de l’OUPSA (de Schryver 2010a), illustré à la figure 12.

p17-02.png

Figure 12 : Distribution alphabétique des signes de lemmes dans un dictionnaire zoulou basé sur un corpus dérivé des principaux types d'un corpus général de 7,5 millions de mots + un corpus zoulou de manuels scolaires de 1 million de mots

Comme on peut le constater, les deux règles alphabétiques diffèrent beaucoup. Cela s'explique par le choix fait dans le dictionnaire zoulou de présenter des mots entiers pour toutes les catégories grammaticales sauf les verbes, ce qui rompt avec la tradition du radical pour cette langue. En raison des pré-préfixes du zoulou, en particulier au niveau des noms, les catégories alphabétiques A, I et U sont massives, tout comme la catégorie alphabétique E qui contient les nombreux noms locativisés pour lesquels la stratégie de locativisation « e-/o-...-ini » a été utilisée (de Schryver et Gauton 2002).

Des distributions alphabétiques atypiques, telles que celle présentée dans la Figure 12, devraient rappeler à tout futur compilateur d'un dictionnaire de langue bantoue qu'il convient de réfléchir attentivement au groupe cible envisagé. En raisonnant à partir du groupe d'utilisateurs cible, cela conduit ensuite à une décision sur la présentation. Étant donné que le dictionnaire zoulou était destiné aux élèves, l'objectif était de présenter le matériel de la manière la plus conviviale possible, d'où la décision de présenter des mots plutôt que des radicaux pour la plupart des catégories grammaticales. En raisonnant plus en arrière, de la présentation à la lemmatisation réelle requise pour atteindre cette présentation, on se rend compte qu'il y a toujours un lien direct entre le groupe d'utilisateurs cible et l'approche de lemmatisation, et vice versa. En se rapportant à la liste candidate de signes lemmes Lusoga, cela signifie que le groupe cible envisagé est celui qui sera capable de gérer la recherche de radicaux de mots.

## 5.4 Utilisation d'une règle alphabétique pour le Lusoga dans la planification de dictionnaires

Bien que la colonne vertébrale d'une règle alphabétique ne soit qu'une simple liste de pourcentages totalisant cent, c'est un instrument puissant. Il ressort du §5.2 que la distribution du nombre de signes de lemme (langue générale) par catégorie alphabétique en lusoga n’est pas seulement conforme à la règle alphabétique, mais que même le nombre exact pour chaque catégorie est donné, et peut être représenté comme le montre la Figure 13.

p18-01.png

Figure 13 : Distribution des signes de lemmes (de langue générale) par catégorie alphabétique dans un dictionnaire Lusoga prévu (total : 4 250 signes de lemmes)

De plus, les signes de lemmes eux-mêmes sont en attente dans TLex, accompagnés d'une brève signification préliminaire pour chacun.

La règle alphabétique peut également être utilisée pour faire une planification préalable en ce qui concerne la taille du dictionnaire. Supposons qu'un éditeur de dictionnaire envisage un texte central pour un côté du dictionnaire de 350 pages, alors cette règle peut être directement utilisée pour prédire l'allocation de page à chaque catégorie alphabétique, comme le montre la figure 14. De toute évidence, la présentation représentée à la figure 14 n'est autre que la règle alphabétique elle-même, d'où la figure 11, maintenant avec un axe x différent.

p19-01.png

Figure 14 : Distribution du nombre de pages par catégorie alphabétique dans un dictionnaire Lusoga prévu (objectif : 350 pages pour un côté)

Comme dernier exemple de l'utilisation d'une règle alphabétique comme instrument de prédiction, supposons que l'équipe du dictionnaire désire travailler 'à travers l'alphabet' (plutôt que, disons, par classe de mots), et que deux années soient disponibles pour la compilation du texte central, alors la Figure 15 prédit dans quelle semaine quelle catégorie alphabétique devrait être atteinte.

p19-02.png

Figure 15 : Progrès prévu dans l’alphabet pour un dictionnaire Lusoga planifié (objectif : 2 ans ou 104 semaines)

Les données sous-jacentes des Figures 13 à 15 sont présentées dans le Tableau 5, mais il doit être clair que la règle alphabétique peut être utilisée de toute autre manière créative ; pour certaines de ces utilisations, voir les références dans la section §5.1.

Tableau 5 : Prédictions multidimensionnelles aux niveaux de signe-lemme, de page et de temps pour un dictionnaire planifié en lusoga, en utilisant une règle alphabétique pour le lusoga

p20-01.png

## 6. Discussion

Dans cet article, nous avons illustré comment une liste de fréquences lemmatisées peut être construite directement dans un système d'écriture de dictionnaire comme TLex, en utilisant comme entrée des mots orthographiques simples avec des fréquences d'occurrence générées par des logiciels de requête de corpus comme WordSmith Tools. Ces logiciels spécifiques ne sont pas essentiels à la procédure, mais ils ont été utilisés un certain nombre de fois maintenant et ont prouvé leur valeur. Des programmes comparables feront également l'affaire ; ce qui est important à retenir du texte, ce sont les étapes nécessaires. La procédure est un processus majoritairement manuel, qui doit prendre en compte le groupe cible futur, et un processus au cours duquel tous les détails sont consignés afin que l'on puisse se servir instantanément de deux types de règles : une règle de catégorie grammaticale et une règle alphabétique. Un corpus lusoga présenté dans le premier de nos trois articles liés a été traité pour démontrer le fonctionnement réel, et des comparaisons ont également été faites avec un projet de dictionnaire zoulou achevé.

L'honnêteté nous oblige cependant à admettre que la procédure décrite est « idéale ». En pratique, étant donné que les données du corpus devaient être analysées avant de pouvoir être expliquées — et que l'étiquetage morpho-syntaxique et la lemmatisation n'étaient que les premières étapes de l'analyse — même une tâche apparemment basique comme celle de déterminer la ou les natures grammaticales d'une forme orthographique de mot n'était pas si triviale. Pour commencer toute analyse, il faut d'abord un moyen de créer de l'ordre, en regroupant le matériel apparenté. Mais à partir du moment où on commence à regrouper le matériel, on a déjà pris une décision sur la façon d'analyser ce matériel, car l'affectation des parties du discours dépend du cadre ou de la théorie de l'analyse. Inversement, sans décisions préalables, on ne peut pas commencer à regrouper et donc on ne peut jamais arriver à une analyse. Cette énigme du poulet et de l’œuf a été en partie résolue en s’appuyant sur les connaissances acquises concernant les langues bantoues, comme par exemple résumées dans des manuels tels que celui de Nurse et Philippson (2003) ou les précédents de Guthrie (1948, 1953), Doke (1954) et Bryan (1959). De plus, au fur et à mesure que l'analyse du matériel du corpus progressait, nous sommes retournés vers le matériel qui avait déjà été complété dans le fichier TLex, nous avons réétiqueté une partie du matériel, et nous avons relancé les scripts Lua afin de générer une 'mise à jour' de la liste de fréquence lemmatisée.

Autrement dit, le simple fait d'étiqueter certaines formes de mots comme démonstratives ou possessives, et de les considérer sous le large parapluie des pronoms, franchit déjà la ligne entre l'analyse et l'explication. Cela dit, malgré les connaissances reçues, nous avons essayé de nous en tenir le plus possible à ce que nous pouvions observer dans les données du corpus, en regardant aussi le contexte plus large et donc en évitant de limiter notre regard aux mots isolés. Avec cela, nous sommes maintenant prêts pour la prochaine étape, l'explication réelle du matériel.

## Remerciements

La recherche pour cet article a été financée par le Fonds spécial de recherche de l'Université de Gand. Merci aux deux arbitres anonymes.

## Notes de fin

1. Pour plus de détails sur la différence entre les systèmes d'écriture conjonctifs et disjonctifs en bantou, voir Prinsloo et de Schryver (2002b).

2. La question de savoir s'il s'agit ou non d'une erreur dépend en fait de la stratégie de lemmatisation choisie. En lexicographie ngounie, il existe une 'tradition du radical' (Ziervogel 1965, Van Wyk 1995), donc si l'on présente également les noms et les verbes sous les mêmes radicaux (là où cela est pertinent), alors on pourrait effectivement regrouper leurs fréquences également. Inversement, on peut faire valoir qu'il convient de maintenir séparées les fréquences des différentes catégories grammaticales, laissant ainsi certaines options de présentation ouvertes jusqu'à la compilation effective du dictionnaire. À cet égard, Prinsloo (1991), dans la toute première étude exploratoire de l'utilisation des comptes de fréquence pour la rédaction de dictionnaires de langues bantoues, a souligné : « Il est très important de noter que l'interprétation des résultats d'une étude de fréquence de mots est étroitement liée à l'approche lexicographique et à la politique éditoriale à partir de laquelle le lexicographe a commencé » (Prinsloo 1991 : 59). La section dont cette phrase est tirée, 'Frequency studies in perspective' (Prinsloo 1991: 59-60), traite en fait des options/décisions de lemmatisation, bien que Prinsloo n'utilise ni le terme ni le concept de lemmatisation.

3. À propos, les grammaires incluses en tant que pages centrales dans ces dictionnaires sont en outre les premières mini-grammaires fondées sur un corpus pour une langue bantoue, comme le décrivent de Schryver et Taljard (2007) pour le sotho du nord et de Schryver (2010b) pour le zoulou.

4. Ceci est montré littéralement dans la figure 1, où les données sont triées sur le champ 'Rank', de sorte que l'on passe vraiment du plus fréquent au moins fréquent. Une autre option consiste à utiliser des filtres pour extraire la section la plus fréquente de la base de données, à travailler dans l'ordre alphabétique (ou dans n'importe quel autre ordre, même aléatoire).

5. Pour en savoir plus sur les avantages, voir par exemple de Schryver et al. (2004), de Schryver (2008a, 2008b), de Schryver et Wilkes (2008) et de Schryver (2009).

6. Lorsqu'il n'existe pas de fréquences rapides et approximatives, un script Lua (voir plus loin) s'occupe de cet aspect en répartissant automatiquement les fréquences de manière égale dans un premier temps (sous réserve de correction ultérieure).

7. Les éléments sans valeur n'étaient pas étiquetés, mais supprimés. Le matériel avec une mauvaise répartition parmi les sources a été marqué comme tel, indiquant qu'il peut nécessiter une étiquette.

8. Le coefficient de corrélation du moment produit de Pearson r entre les distributions des parties du discours non lemmatisées et lemmatisées est de 0,85.

9. Le concept de règle alphabétique peut être attribué au « système de blocs de répartition des entrées de dictionnaire par lettres initiales » élaboré pour l'anglais par Edward L. Thorndike dans les années 1950 (Landau 2001 : 360-362). Thorndike a divisé l'alphabet en 105 blocs: 6 pour A (A1: a-adk, A2: adl-alh, A3: ali-angk,...),... 1 pour J (J50: j-jz),... 3 pour W (..., W104: wit-wz) et 1 pour XYZ (XYZ105: x-zz). Avec approximativement le même poids attribué à chacun de ces blocs, cette série reflète supposément la 'distribution des unités lexicales à travers l'alphabet'. Voir aussi Jackson (2002: 163-164), Moon (2004: 649-650) et Svensén (2009: 406).

10.Le coefficient de corrélation du moment du produit de Pearson r entre les deux distributions alphabétiques non lemmatisées est un excellent 0,97; alors qu'il n'est que de 0,56 entre la distribution non lemmatisée complète et la distribution lemmatisée, et de 0,49 entre la distribution non lemmatisée supérieure et la distribution lemmatisée.

11. Il convient de noter que les lettres c, j, q, r et x ne sont pas natives du lusoga, mais peuvent apparaître dans des abréviations empruntées, des noms de lieux et des noms de famille, etc.

## Notes

p27-01.png

## Références

BNC. 1994–2018. British National Corpus. Available online at: http://www.natcorp.ox.ac.uk/.

Bosch, S.E. and L. Pretorius. 2003. Building a Computational Morphological Analyser/Generator for Zulu Using the Xerox Finite-State Tools. Proceedings of the Workshop on Finite-State Methods in Natural Language Processing, 10th Conference of the European Chapter of the Association for Computational Linguistics: 27-34. Budapest: ACL.

Bosch, S.E. and L. Pretorius. 2004. Software Tools for Morphological Tagging of Zulu Corpora and Lexicon Development. Proceedings of the 4th International Language Resources and Evaluation Conference: 1251-1254. Lisbon: ARTIPOL.

Bosch, S.E., L. Pretorius and A. Fleisch. 2008. Experimental Bootstrapping of Morphological Analysers for Nguni Languages. Nordic Journal of African Studies 17(2): 66-88.

Bryan, M.A. 1959. The Bantu Languages of Africa (Handbook of African Languages 4). London: Oxford University Press (for the International African Institute).

De Pauw, G., G.-M. de Schryver and J. van de Loo. 2012. Resource-light Bantu Part-of-speech Tagging.

De Pauw, G., G.-M. de Schryver, M.L. Forcada, K. Sarasola, F.M. Tyers and P.W. Wagacha (Eds). 2012. Proceedings of the Workshop on Language Technology for Normalisation of Less-Resourced Languages (SaLTMiL 8 — AfLaT 2012): 85-92. Istanbul: European Language Resources Association.

De Pauw, G., G.-M. de Schryver and P.W. Wagacha. 2006. Data-driven Part-of-Speech Tagging of Kiswahili.

Sojka, P., I. Kopeček and K. Pala (Eds). 2006. Text, Speech and Dialogue, 9th International Conference, TSD 2006, Brno, Czech Republic, September 11–15, 2006, Proceedings (Lecture Notes in Artificial Intelligence (LNAI), subseries of Lecture Notes in Computer Science (LNCS) 4188): 197-204. Berlin: Springer-Verlag.

De Pauw, G., G.-M. de Schryver and P.W. Wagacha. 2006–18. AfLaT — African Language Technology. Available online at: http://aflat.org/.

de Schryver, G.-M. 1999. Bantu Lexicography and the Concept of Simultaneous Feedback, Some Preliminary Observations on the Introduction of a New Methodology for the Compilation of Dictionaries with Special Reference to a Bilingual Learner's Dictionary Cilubà-Dutch. Unpublished M.A. dissertation. Ghent: Ghent University.

de Schryver, G.-M. 2003. Drawing up the Macrostructure of a Nguni Dictionary, with Special Reference to isiNdebele. South African Journal of African Languages 23(1): 11-25.

de Schryver, G.-M. 2005. Concurrent Over- and Under-treatment in Dictionaries — The Woordeboek van die Afrikaanse Taal as a Case in Point. International Journal of Lexicography 18(1): 47-75.

de Schryver, G.-M. 2007. Oxford Bilingual School Dictionary: Northern Sotho and English / Pukuntšu ya Polelopedi ya Sekolo: Sesotho sa Leboa le Seisimane. E gatišitšwe ke Oxford. Cape Town: Oxford University Press Southern Africa.

de Schryver, G.-M. 2008a. The Lexicographic Treatment of Quantitative Pronouns in Zulu. Lexikos 18: 92-105.

de Schryver, G.-M. 2008b. A New Way to Lemmatize Adjectives in a User-friendly Zulu–English Dictionary. Lexikos 18: 63-91.

de Schryver, G.-M. 2009. The Lexicographic Treatment of Ideophones in Zulu. Lexikos 19: 34-54.

de Schryver, G.-M. 2010a. Oxford Bilingual School Dictionary: Zulu and English / Isichazamazwi Sesikole Esinezilimi Ezimbili: IsiZulu NesiNgisi, Esishicilelwe abakwa-Oxford. Cape Town: Oxford University Press Southern Africa.

de Schryver, G.-M. 2010b. Revolutionizing Bantu Lexicography — A Zulu Case Study. Lexikos 20: 161-201.

de Schryver, G.-M. 2013. Tools to Support the Design of a Macrostructure.

Gouws, R.H., U. Heid, W. Schweickard and H.E. Wiegand (Eds). 2013. Dictionaries. An International Encyclopedia of Lexicography. Supplementary Volume: Recent Developments with Focus on Electronic and Computational Lexicography (Handbooks of Linguistics and Communication Science, HSK 5.4): 1384-1395. Berlin: Walter de Gruyter.

de Schryver, G.-M. and R. Gauton. 2002. The Zulu Locative Prefix ku- Revisited: A Corpus-based Approach. Southern African Linguistics and Applied Language Studies 20(4): 201-220.

de Schryver, G.-M. and N.S. Kabuta. 1997. Lexicon Cilubà–Nederlands, Een circa 2500-lemma's-tellend strikt alfabetisch geordend vertalend aanleerderslexicon met decodeer-functie ten behoeve van studenten Afrikaanse Talen & Culturen aan de Universiteit Gent (Recall Linguistics Series 1). Ghent: Recall.

de Schryver, G.-M. and N.S. Kabuta. 1998. Beknopt woordenboek Cilubà–Nederlands & Kalombodimfùndilu kàà Cilubà (Spellingsgids Cilubà), Een op gebruiks-frequentie gebaseerd vertalend aanleerderslexicon met decodeerfunctie bestaande uit circa 3.000 strikt alfabetisch geordende lemma's & Mfùndilu wa myakù ìdì ìtàmba kumwèneka (De orthografie van de meest gangbare woorden) (Recall Linguistics Series 12). Ghent: Recall.

de Schryver, G.-M. and D.J. Prinsloo. 2000. Electronic Corpora as a Basis for the Compilation of African-language Dictionaries, Part 1: The Macrostructure. South African Journal of African Languages 20(4): 291-309.

de Schryver, G.-M. and D.J. Prinsloo. 2001. Corpus-based Activities versus Intuition-based Compilations by Lexicographers, the Sepedi Lemma-sign List as a Case in Point. Nordic Journal of African Studies 10(3): 374-398.

de Schryver, G.-M. and D.J. Prinsloo. 2003. Compiling a Lemma-sign List for a Specific Target User Group: The Junior Dictionary as a Case in Point. Dictionaries: Journal of The Dictionary Society of North America 24: 28-58.

de Schryver, G.-M. and M. Reynolds. 2014. Oxford Bilingual School Dictionary: IsiXhosa and English / Oxford isiXhosa-isiNgesi English-isiXhosa Isichazi-magama sesikolo. Cape Town: Oxford University Press Southern Africa.

de Schryver, G.-M. and E. Taljard. 2007. Compiling a Corpus-based Dictionary Grammar: An Example for Northern Sotho. Lexikos 17: 37-55.

de Schryver, G.-M., E. Taljard, M.P. Mogodi and S. Maepa. 2004. The Lexicographic Treatment of the Demonstrative Copulative in Sesotho sa Leboa — An Exercise in Multiple Crossreferencing. Lexikos 14: 35-66.

de Schryver, G.-M. and A. Wilkes. 2008. User-friendly Dictionaries for Zulu: An Exercise in Complexicography.

Bernal, E. and J. DeCesaris (Eds). 2008. Proceedings of the XIII EURALEX International Congress (Barcelona, 15–19 July 2008) (Sèrie Activitats 20): 827-836. Barcelona: Institut Universitari de Lingüística Aplicada, Universitat Pompeu Fabra.

Doke, C.M. 1954. The Southern Bantu Languages (Handbook of African Languages). London: Oxford University Press (for the International African Institute).

Guthrie, M. 1948. The Classification of the Bantu Languages (Handbook of African Languages). London: Oxford University Press (for the International African Institute).

Guthrie, M. 1953. The Bantu Languages of Western Equatorial Africa (Handbook of African Languages). London: Oxford University Press (for the International African Institute).

Hanks, P. 2001. The Probable and the Possible: Lexicography in the Age of the Internet.

Lee, S. (Ed.). 2001. ASIALEX 2001 Proceedings, Asian Bilingualism and the Dictionary: 1-15. Seoul: Center for Linguistic Informatics Development, Yonsei University.

Hillewaert, S. and G.-M. de Schryver. 2004. Online Kiswahili (Swahili) — English Dictionary. Available online at: http://africanlanguages.com/swahili/.

Hurskainen, A. 1992. A Two-level Computer Formalism for the Analysis of Bantu Morphology: An Application to Swahili. Nordic Journal of African Studies 1(1): 87-122.

Hurskainen, A. 2016. Helsinki Corpus of Swahili 2.0 (HCS 2.0) Annotated Version. Available online at: http://urn.fi/urn:nbn:fi:lb-2016011301.

Jackson, H. 2002. Lexicography: An Introduction. London: Taylor & Francis Routledge.

Joffe, D. and G.-M. de Schryver. 2002–18. TLex Suite — Dictionary Compilation Software. Available online at: http://tshwanedje.com/tshwanelex/.

Joffe, D. and G.-M. de Schryver. 2005. Representing and Describing Words Flexibly with the Dictionary Application TshwaneLex.

Ooi, V.B.Y., A. Pakir, I. Talib, L. Tan, P.K.W. Tan and Y.Y. Tan (Eds). 2005. Words in Asian Cultural Contexts, Proceedings of the 4th Asialex Conference, 1–3 June 2005, M Hotel, Singapore: 108-114. Singapore: Department of English Language and Literature & Asia Research Institute, National University of Singapore.

Khumalo, L. 2015. Semi-automatic Term Extraction for an isiZulu Linguistic Terms Dictionary. Lexikos 25: 495-506.

Kilgarriff, A. 1997. Putting Frequencies in the Dictionary. International Journal of Lexicography 10(2): 135-155.

Knowles, F. 1983. Towards the Machine Dictionary, 'Mechanical' Dictionaries.

Hartmann, R.R.K. (Ed.). 1983. Lexicography: Principles and Practice: 181-193. London: Academic Press.

Landau, S.I. 2001. Dictionaries: The Art and Craft of Lexicography (2nd edition). Cambridge: Cambridge University Press.

Mbatha, M.O. 2006. Isichazamazwi sesiZulu. Pietermaritzburg: New Dawn Publishers.

Moon, R. 2004. Cawdrey's A Table Alphabeticall: A Quantitative Approach.

Williams, G. and S. Vessier (Eds). 2004. Proceedings of the Eleventh EURALEX International Congress, EURALEX 2004, Lorient, France, July 6–10, 2004: 639-650. Lorient: Faculté des Lettres et des Sciences Humaines, Université de Bretagne Sud.

Mpungose, M.H. 1998. Analysis of the Word-initial Segment with Reference to Lemmatising Zulu Nasal Nouns. Lexikos 8: 65-87.

Nabirye, M. 2016. A Corpus-based Grammar of Lusoga. Unpublished Ph.D. dissertation. Ghent: Ghent University.

Nkabinde, A.C. 1975. A Revision of the Word Categories in Zulu. Unpublished PhD dissertation. Pretoria: UNISA.

Nurse, D. and G. Philippson (Eds). 2003. The Bantu Languages (Language Family Series 4). London: Routledge.

Prinsloo, D.J. 1991. Towards Computer-assisted Word Frequency Studies in Northern Sotho. South African Journal of African Languages 11(2): 54-60.

Prinsloo, D.J. 2004. Revising Matumo's Setswana-English-Setswana Dictionary. Lexikos 14: 158-172.

Prinsloo, D.J. 2010. Die verifiëring, verfyning en toepassing van leksikografiese liniale vir Afrikaans. Lexikos 20: 390-409.

Prinsloo, D.J. 2011. A Critical Analysis of the Lemmatisation of Nouns and Verbs in isiZulu. Lexikos 21: 169-193.

Prinsloo, D.J. and S.E. Bosch. 2012. Kinship Terminology in English–Zulu / Northern Sotho Dictionaries — A Challenge for the Bantu Lexicographer.

Fjeld, R.V. and J.M. Torjusen (Eds). 2012. Proceedings of the 15th EURALEX International Congress, 7–11 August, 2012, Oslo: 296-303. Oslo: Department of Linguistics and Scandinavian Studies, University of Oslo.

Prinsloo, D.J. and G.-M. de Schryver. 2002a. Designing a Measurement Instrument for the Relative Length of Alphabetical Stretches in Dictionaries, with Special Reference to Afrikaans and English.

Braasch, A. and C. Povlsen (Eds). 2002. Proceedings of the Tenth EURALEX International Congress, EURALEX 2002, Copenhagen, Denmark, August 13–17, 2002: 483-494. Copenhagen: Center for Sprogteknologi, Københavns Universitet.

Prinsloo, D.J. and G.-M. de Schryver. 2002b. Towards an 11 x 11 Array for the Degree of Conjunctivism / Disjunctivism of the South African Languages. Nordic Journal of African Studies 11(2): 249-265.

Prinsloo, D.J. and G.-M. de Schryver. 2003. Effektiewe vordering met die Woordeboek van die Afrikaanse Taal soos gemeet in terme van 'n multidimensionele Liniaal.

Botha, W. (Ed.). 2003. 'n Man wat beur: Huldigingsbundel vir Dirk van Schalkwyk: 106-126. Stellenbosch: Bureau of the WAT.

Prinsloo, D.J. and G.-M. de Schryver. 2005. Managing Eleven Parallel Corpora and the Extraction of Data in All Official South African Languages.

Daelemans, W., T. du Plessis, C. Snyman and L. Teck (Eds). 2005. Multilingualism and Electronic Language Management. Proceedings of the 4th International MIDP Colloquium, 22-23 September 2003, Bloemfontein, South Africa (Studies in Language Policy in South Africa 4): 100-122. Pretoria: Van Schaik Publishers.

Prinsloo, D.J. and G.-M. de Schryver. 2007. Crafting a Multidimensional Ruler for the Compilation of Sesotho sa Leboa Dictionaries.

Mojalefa, M.J. (Ed.). 2007. Rabadia Ratšhatšha: Studies in African Language Literature, Linguistics, Translation and Lexicography: 177-201. Stellenbosch: SUN PReSS.

Scott, M. 1996–2018. WordSmith Tools. Available online at: http://www.lexically.net/wordsmith/.

Sinclair, J.M. 1995. Collins Cobuild English Dictionary. London: HarperCollins.

Svensén, B. 2009. A Handbook of Lexicography. The Theory and Practice of Dictionary-Making. Cambridge: Cambridge University Press.

Taljard, E., D.J. Prinsloo and N. Bosman. 2017. Honderd jaar Afrikaanse Woordelys en Spelreëls — 'n oorsig en waardering. Deel 2: Die gebruiker in fokus. Tydskrif vir Geesteswetenskappe 57(2.1): 302-322.

Van Wyk, E.B. 1995. Linguistic Assumptions and Lexicographical Traditions in the African Languages. Lexikos 5: 82-96.

Ziervogel, D. 1965. Die probleme van leksikografie in die Suid-Afrikaanse Bantoetale. Taalfasette 1(1): 45-53.

Zipf, G.K. 1935. The Psycho-Biology of Language. Boston, MA: Houghton Mifflin Co.

Addendum 1: Lua script: GenerateSecondSide.lua

p28-01.png

p29-01.png

## Addendum 2 : script Lua : AssignRankBasedOnSortBy.lua

p30-01.png

p31-01.png

## Addendum 3 : script Lua : AssignFrequencyBandBasedOnRank.lua

p32-01.png

p33-01.png
