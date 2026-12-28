> Machine translation (fr) of "Issues in the Planning and Design of a Bilingual (English–Northern Sotho) Explanatory Dictionary for Industrial Electronics" by Elsabé Taljard, Rachélle Gauton, Liam A. Gauton, https://lexikos.journals.ac.za/pub/article/view/1169, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Problèmes de planification et de conception d'un dictionnaire explicatif bilingue (anglais–sotho du Nord) pour l'électronique industrielle

Elsabé Taljard, Rachélle Gauton, Liam A. Gauton

**Affiliations**  
Elsabé Taljard, Department of African Languages, University of Pretoria,  
Pretoria, Republic of South Africa (),  
Rachélle Gauton, Department of African Languages, University of Pretoria,  
Pretoria, Republic of South Africa ()  
and  
Liam A. Gauton, NamITech Pty. Ltd. and Department of African Languages,  
University of Pretoria, Pretoria, Republic of South Africa  
()

## Résumé

L'objectif de cet article est la planification et la conception d'un dictionnaire bilingue, explicatif, pour l'électronique industrielle, avec un utilisateur cible clairement délimité et très spécifique en tête. Étant donné que le nombre de lemmes à traiter dans le dictionnaire est limité à 500, un soin particulier doit être apporté à la sélection des lemmes qui sont pertinents à la fois pour l'objectif du dictionnaire et pour les besoins de l'utilisateur cible. Il est indiqué que la principale considération dans la planification du dictionnaire envisagé est la convivialité, telle que dictée par les utilisateurs cibles prévus. Dans cet article, une approche novatrice pour la sélection semi-automatique de lemmes pour l'inclusion dans un dictionnaire de LSP est décrite. La procédure utilisée pour l'extraction d'informations définitionnelles à partir d'un corpus électronique est également expliquée.

## Mots-clés

LEXICOGRAPHIE DES LSP, PLANIFICATION DE DICTIONNAIRE, SÉLECTION DE LEMMES, EXTRACTION SEMI-AUTOMATIQUE DE TERMES, INFORMATION DÉFINITIONNELLE, ÉLECTRONIQUE INDUSTRIELLE, LEXICOGRAPHIE BASÉE SUR CORPUS

## Résumé : Questions relatives à la planification et à la conception d'un dictionnaire explicatif bilingue (anglais–sotho du Nord) pour l'électronique industrielle.

Die fokus van hierdie artikel is die beplanning en ontwerp van 'n tweetalige, verklarende woordeboek vir industriële elektronika met 'n duidelik afgebakende en baie spesifieke teikengebruiker in gedagte. Aangesien die getal lemmas vir behandeling in die woordeboek tot 500 beperk is, moet besondere sorg gedra word dat daardie lemmas gekies word wat beantwoord aan die doel van die woordeboek én die behoeftes van die teikengebruiker. Daar word uitgewys dat die hoofoorweging in die beplanning van die beoogde woordeboek gebruikersvriendelikheid is, soos bepaal deur die bestemde teikengebruikers. In hierdie artikel word 'n nuwe benadering tot die semi-outomatiese keuse van lemmas vir insluiting in 'n vakwoordeboek beskryf. Die prosedure wat vir die onttrekking van definisiële inligting uit 'n elektroniese korpus gebruik word, word ook verduidelik.

Sleutelwoorde: LEKSIKOGRAFIE VIR VAKWOORDEBOEKE, WOORDEBOEKBEPLANNING, LEMMASELEKSIE, SEMI-OUTOMATIESE TERMONTTREKKING, DEFINISIËLE INLIGTING, INDUSTRIËLE ELEKTRONIKA, KORPUS-GEBASEERDE LEKSIKOGRAFIE

## 1. Introduction

La recherche sur laquelle repose cet article fait partie d'un projet plus vaste intitulé Language, Educational Effectiveness and Economic Outcomes, donc LE 3 O, réalisé sous les auspices du Centre for Research in the Politics of Language (CentRePoL) de l'Université de Pretoria. L'objectif principal de ce projet, tel qu'énoncé par Webb (2005 : 5), est de contribuer à la lutte contre la pauvreté et les inégalités dans la répartition des richesses grâce au développement de la littératie professionnelle des travailleurs. Pour ce faire, il s'agit de "rechercher le rôle de la langue dans l'enseignement et la formation professionnels, de proposer des moyens de reconnaître et de corriger le rôle fondamental de la langue dans la formation et la pratique professionnelles, et de proposer des politiques spécifiques concernant le rôle de la langue dans la formation continue en Afrique du Sud". L'un des sous-projets est l'introduction du Sotho du Nord comme moyen d'enseignement dans un cours d'électronique industrielle (IE) enseigné dans deux collèges d'enseignement supérieur et de formation continue (FET) dans la grande région métropolitaine de Tshwane. Une des ramifications de ce projet est la compilation d’un dictionnaire explicatif bilingue (anglais-sotho du Nord) pour l’électronique industrielle (BEDIE). En raison de contraintes financières et autres, le nombre de termes à traiter dans le dictionnaire est limité à environ 500. En raison de cette restriction plutôt sévère, une attention particulière doit être portée à la planification lexicographique et terminologique appropriée de ce dictionnaire (plutôt rudimentaire) afin que la quantité maximale d'informations pertinentes puisse être transmise à l'utilisateur de la manière la plus efficace. La planification de ce dictionnaire constitue donc le centre d'intérêt de cet article, avec une référence spécifique à la sélection de la liste des lemmes et à l'extraction semi-automatique des informations définitoires à partir d'un corpus électronique d'IE en anglais. La compilation proprement dite du dictionnaire se déroulera en deux phases. La première phase consistera à sélectionner les termes anglais à inclure dans le dictionnaire, suivie de la rédaction de définitions terminologiques pour les termes sélectionnés. Au cours de la deuxième phase, les termes et leurs définitions seront traduits en sotho du Nord. La traduction des termes sélectionnés et de leurs définitions de la source originale anglaise en sotho du Nord est une entreprise qui génère ses propres pièges et défis et ne relève pas de la présente enquête. (Cf. Gauton et al. (à paraître) pour un exposé des difficultés inhérentes à ce type de traduction).

## 2. Objet et fonction du dictionnaire

Gouws et Prinsloo (2005 : 13) soulignent que le but d'un dictionnaire est déterminé par, entre autres, sa nature typologique et son groupe utilisateur cible. Typologiquement parlant, le dictionnaire envisagé sera un dictionnaire explicatif entièrement bilingue (anglais, sotho du Nord), unidirectionnel (anglais → sotho du Nord). En tenant compte des circonstances spécifiques du groupe utilisateur cible, le dictionnaire jouera un rôle important en tant qu'aide à l'apprentissage. L'intention est d'inclure le dictionnaire en annexe du manuel utilisé pour l'enseignement de l'électronique industrielle afin de permettre un accès immédiat aux informations fournies dans le dictionnaire. Cela offrirait aux utilisateurs l'opportunité d'accéder aux définitions des termes de base de l'électronique industrielle dans leur langue maternelle, et leur fournirait également les équivalents en sotho du Nord des termes clés. Le BEDIE est donc principalement destiné à aider les apprenants à décoder des textes écrits dans une langue qui leur est étrangère, à savoir l’anglais.

## 3. Utilisateurs cibles visés

Selon Bergenholtz et Tarp (1995: 20, 21), trois aspects cruciaux doivent être pris en compte lors de l'établissement du profil de l'utilisateur cible visé, à savoir la compétence en langue maternelle, la compétence en langue étrangère et les connaissances encyclopédiques. Les utilisateurs cibles du BEDIE sont des apprenants âgés de 15 à 21 ans, dont la langue maternelle est le sotho du Nord, mais qui ont jusqu’à présent reçu leur éducation formelle principalement par le biais de l’anglais, qui est pour la plupart d’entre eux une deuxième ou même une troisième langue. Étant donné que le sotho du Nord n'a pas été utilisé dans une large mesure comme langue d'enseignement au cours de leur scolarité formelle, on suppose que leurs compétences académiques en sotho du Nord sont plutôt inférieures au niveau attendu, en particulier dans un domaine technique tel que l'électronique industrielle. Ceci est confirmé par les résultats préliminaires d’un test d’attitude réalisé par l’équipe LE 3 O dans les deux collèges impliqués dans ce projet, tel que rapporté par Webb (2005: 121): 41,7% des apprenants qui ont indiqué que leur langue maternelle est le sotho du Nord, ont répondu en disant qu’ils ne peuvent pas bien parler le sotho du Nord; 60,8% ont indiqué qu’ils ne peuvent pas bien lire le sotho du Nord, tandis que 70% ont indiqué qu’ils ne maîtrisent pas suffisamment l’écriture du sotho du Nord. On peut donc conclure que la compétence en langue maternelle de l'utilisateur cible visé est en dessous de la norme. En ce qui concerne leur maîtrise de l'anglais, c'est-à-dire la compétence en langue étrangère, les tests de compétence ont révélé que leur maîtrise de l'anglais est également bien en dessous de la norme, comme le montrent les exemples extraits des travaux écrits réalisés par les étudiants lors de ce test. Comparez quelques exemples choisis au hasard de documents écrits produits par des apprenants au cours du test de compétence linguistique en anglais, cités dans Webb (2005: 12) et présentés dans l’exemple (1).

(1) — When we approaches the steps … there was so many people try to get their class … rember it was a serious injured … school help by paying everything to him … there is no job where you cold find one races only.

I hope my situation will be requested soon … my friend miss to step on the stairs and it was hurt badly.

He doesn't help the customer well. When you give the bus drive the bus you must already teach him the ruel of the road and keep the customer good. And they must obey the ruel of the customer; I will happy with the manager her us.

Il est intéressant de noter la divergence entre la perception qu'ont les apprenants de leur propre compétence et leur maîtrise réelle de l'anglais — selon Webb (2005: 119), 92 % des répondants ont déclaré qu'ils parlaient bien/très bien anglais, 96,8 % ont indiqué qu'ils pouvaient le lire bien/très bien, 90,7 % étaient d'avis qu'ils pouvaient écrire en anglais bien/très bien, tandis que 99,1 % ont indiqué que leur compréhension de l'anglais est bonne/très bonne. Cela contraste fortement avec l'utilisation réelle de l'anglais, comme en témoignent les exemples ci-dessus.

En ce qui concerne leurs connaissances encyclopédiques, il faut garder à l'esprit que les apprenants entrant dans un collège FET ont eu peu, voire aucune, exposition à une matière telle que l'électronique industrielle. Deuxièmement, en tenant compte des résultats d'évaluation disponibles, il faut conclure que même après la formation l'utilisateur cible visé a un niveau moyen à faible de connaissances encyclopédiques et peut donc être considéré comme un profane. À cet égard, comparez le Tableau 1 montrant les résultats obtenus pour l'électronique industrielle au cours des trois premières années de formation dans les deux collèges, tels que cités par Webb (2005 : 50).

Tableau 1 : Résultats de l'évaluation, trimestre 2, 2002

p04-01.png

En termes des quatre principaux types de profil utilisateur distingués par Bergenholtz et Tarp (1995 : 21), le profil utilisateur pour ce projet particulier est indiqué dans la Figure 1.

Comme le soulignent Bergenholtz et Tarp (1995 : 21), il convient de garder à l'esprit que la transition entre les différents types est fluide.

Compte tenu de la situation plus large de l'Afrique du Sud en ce qui concerne la culture de l'utilisation du dictionnaire, on peut en outre supposer que les utilisateurs cibles ont eu très peu, voire aucune, exposition à la culture de l'utilisation du dictionnaire. Selon Gouws et Prinsloo (2005 : 42), la majorité des Sud-Africains se retrouvent dans un « environnement culturel pré-dictionnaire ». Cela est particulièrement valable pour les locuteurs des langues bantoues d'Afrique du Sud. Atkins (tel que cité par Gouws et Prinsloo (2005 : 42)) affirme que les locuteurs de ces langues « n'ont pas eu, durant leurs années formatrices, accès à des dictionnaires de la richesse et de la complexité de ceux actuellement disponibles pour les langues européennes. Ils n'ont pas eu l'occasion d'intérioriser la structure et les objectifs d'un bon dictionnaire ». Si la facilité d'utilisation doit être l'une des considérations principales dans la compilation du BEDIE, il faut prendre acte de l'absence presque totale d'une culture du dictionnaire et de l'absence de compétences de consultation du dictionnaire qui en résulte.

Figure 1 : Profil utilisateur : dictionnaire IE

p05-01.png

## 4. Planification du dictionnaire

Les membres de l'équipe impliqués dans la planification du dictionnaire ont estimé qu'il était extrêmement important que le dictionnaire envisagé soit planifié selon de bons principes terminologiques et lexicographiques. En tenant compte à la fois du profil des utilisateurs cibles et de l'objectif du dictionnaire, il a été décidé qu'une approche conviviale à l'extrême est la seule appropriée. Cela a des implications directes à la fois sur la micro- et la macrostructure du dictionnaire prévu. En ce qui concerne la microstructure, la valeur d'une structure plutôt simplifiée doit être mise en balance avec la nécessité de fournir le maximum d'informations encyclopédiques. Le nombre maximum de catégories de données qui constitue l'article du dictionnaire est de cinq, y compris le lemme lui-même. Comparer l'exemple (2).

(2) <lemma> negative type

<définition> morceau de semi-conducteur dopé avec des impuretés, ce qui lui permet de donner des électrons

<symbol> N-type

<cross-reference address> ALSO SEE: positive type

<synonym> (none)

La typologie d'ordre est strictement alphabétique, plutôt que thématique comme c'est souvent le cas dans les dictionnaires LSP. Cependant, il faut garder à l'esprit qu'une des fonctions d'un bon dictionnaire de LSP est de révéler les relations conceptuelles existant entre différents termes. Bergenholtz et Tarp (1995: 199) soulignent que le principe de l'ordre alphabétique exclut l'illustration des relations conceptuelles, puisque les concepts apparaissent hors contexte dans un ordre arbitraire. L'utilisateur n'a donc pas une vue d'ensemble de la structure conceptuelle du domaine en question. Bien que ce soit un point valable, il faut garder à l'esprit que tous les concepts liés ne partagent pas nécessairement le même mot-vedette. Un ordre thématique révélerait donc certaines relations conceptuelles, mais n'offre pas la solution ultime au problème. D'autre part, un ordre alphabétique est pratique, rapide et familier à l'utilisateur et, compte tenu du profil de l'utilisateur cible du BEDIE, probablement le principe d'ordre approprié. Cependant, l'exposition des relations conceptuelles ne peut pas être sacrifiée au nom de la simplicité, donc des stratégies alternatives doivent être employées. Pour le but de ce dictionnaire, principalement deux techniques sont utilisées. Dans le premier cas, le renvoi externe est employé pour indiquer explicitement à l'utilisateur que des concepts spécifiques sont liés. Selon Gouws et Prinsloo (2005: 179), une adresse de renvoi externe peut être située soit ailleurs dans la liste centrale, soit dans un texte distinct en dehors de la liste centrale. Ces deux types de références croisées sont utilisés dans le BEDIE, bien que le second type ne vise pas tant à révéler des relations conceptuelles, mais plutôt à fournir des informations supplémentaires provenant d'une source externe. Comparez les articles de circuit en série et circuit en parallèle dans (3) ci-dessous comme exemple de renvoi à un autre article dans la liste centrale des lemmes.

(3) circuit en série Circuit dans lequel les composants sont connectés de bout en bout de sorte que le courant n'a qu'un seul chemin à suivre dans le circuit. VOIR AUSSI: circuit en parallèle circuit en parallèle Circuit constitué de deux résistances, connectées côte à côte de sorte qu'il y ait plus d'un chemin à travers lequel le courant peut circuler. VOIR AUSSI: circuit en série

Un marqueur de renvoi explicite VOIR AUSSI à la fin des deux articles renvoie l'utilisateur au concept associé. En lisant les deux définitions, l'utilisateur cible peut conceptualiser la nature de la relation existant entre les deux concepts. Deuxièmement, en identifiant le concept supérieur correct pour tous les concepts subordonnés connexes, la nature de la relation entre le supérieur et ses subordonnés est révélée, bien que d'une manière plus implicite. À cet égard, il convient de comparer l'exemple (4), où une relation logique existe entre le concept supérieur "élément métallique du groupe 11 du tableau périodique (élément de transition)" et les deux concepts subordonnés "argent" et "cuivre".

(4) argent Un élément métallique argenté-blanc du Groupe 11 du Tableau Périodique (un élément de transition), avec le numéro atomique 47. Il conduit le courant et la chaleur très bien, même mieux que le cuivre. SYMBOL: Ag. VOIR TABLEAU PÉRIODIQUE p. iv cuivre Un élément métallique rougeâtre du Groupe 11 du Tableau Périodique (un élément de transition), avec le numéro atomique 29. Il est très utilisé dans les travaux électriques car il conduit l'électricité si bien. Cependant, l'or et l'argent conduisent l'électricité mieux que le cuivre. SYMBOL: Cu. VOIR TABLEAU PÉRIODIQUE p. iv Pour améliorer davantage l'ergonomie du dictionnaire, tous les termes utilisés dans une définition donnée qui sont traités dans la liste principale des lemmes du dictionnaire sont imprimés en italique. Cette convention devrait bien sûr être expliquée dans le guide de l'utilisateur qui fera partie des pages liminaires. Les membres de l'équipe ont également décidé de rendre chaque définition terminologique aussi exhaustive que possible, fournissant à l'utilisateur plus qu'une simple paraphrase de base de la signification. Cela compenserait dans une certaine mesure le faible niveau de compétence encyclopédique de l'utilisateur cible. Comparez à cet égard la définition du terme flux de courant dans l'exemple (5).

(5) flux de courant Mouvement des électrons libres à travers un matériau particulier. Alors que les atomes de certains matériaux (les conducteurs) cèdent librement des électrons de leurs orbites externes, d'autres matériaux retiennent ces électrons externes beaucoup plus fortement. Le nombre d'électrons libres disponibles est le facteur qui détermine la facilité avec laquelle le courant va circuler à travers un matériau. Un matériau avec peu d'électrons libres ne laissera passer le courant qu'à contrecœur. En d'autres termes, il offre une opposition au flux de courant. Cette opposition au flux de courant est appelée résistance.

Une structure élargie de distribution des données est envisagée, avec le texte extérieur contenant entre autres un guide de l'utilisateur, une liste d'abréviations et de symboles couramment utilisés, des formules fréquemment utilisées, le tableau périodique ainsi qu'une liste de mots académiques tels que définir, comparer, identifier, illustrer, motiver, etc., rendus nécessaires par le faible niveau de maîtrise de l'anglais des utilisateurs cibles prévus. Le cas échéant, l'utilisateur sera dirigé vers les textes extérieurs au moyen d'un marqueur de référence croisée explicite. Dans (4) ci-dessus, le marqueur VOIR TABLEAU PÉRIODIQUE (avec indication du numéro de page exact) en petites majuscules est utilisé. 1

## 5. Sélection des lemmes à traiter dans le dictionnaire

Selon Bergenholtz et Tarp (1995: 98), la littérature métallexicographique n'a jusqu'à présent accordé que peu d'attention à la sélection des lemmes pour les dictionnaires LSP. Ils citent le doute de la part du métallexicographe sur la possibilité du développement de la théorie comme une raison possible de cette contrainte théorique. Ils suggèrent néanmoins un certain nombre d'approches méthodologiques fondamentales pour la sélection des lemmes à inclure dans un dictionnaire LSP, affirmant que « la qualité en lexicographie pratique inclut une sélection méticuleuse et ciblée des lemmata ». Le processus de sélection décrit ci-dessous a exactement cela à l'esprit et représente une nouvelle approche de la sélection des lemmes pour les dictionnaires LSP, allant au-delà de l'approche par fréquence, qui semble être devenue une pratique standard pour la lexicographie LGP.

Conformément aux évolutions dans l'arène internationale concernant la compilation des dictionnaires de LSP, il a été décidé qu'une approche basée sur le corpus serait suivie pour ce projet. Les avantages d'une telle approche ont souvent été énoncés, l'un d'eux étant la richesse des informations encyclopédiques et linguistiques que le corpus fournit. Comme le remarque Shreve (2001: 773), le texte dans lequel un terme technique apparaît est une source importante d'informations — non seulement sur son usage, sa signification et son adéquation, mais aussi sur la relation qu'il entretient avec d'autres termes. Lorsque des termes coexistent dans un texte, des relations conceptuelles sont établies. Shreve suggère même que la structure conceptuelle plus large d'un domaine particulier ne peut exister à moins d'avoir été établie par ou extraite d'un corpus de textes. La procédure proposée pour la compilation du BEDIE a été conçue pour exploiter et utiliser au maximum toute information fournie par le corpus. Pour ce projet particulier, l'utilisation du corpus tourne autour de deux questions principales : premièrement, la sélection des termes appropriés à insérer dans la liste centrale des lemmes, et deuxièmement, l'extraction des informations définitionnelles qui peuvent être utilisées pour la rédaction des définitions terminologiques.

## 5.1 Compilation d'un corpus spécialisé sur l'électronique industrielle (corpus IE)

Le corpus à usage spécifique utilisé pour la compilation du BEDIE se compose de trois manuels scolaires et d'un glossaire séparé de termes qui forment la base du programme enseigné dans les deux collèges FET de la Grande Zone Métropolitaine de Tshwane mentionnés précédemment. Ces sources sont les suivantes:

Van Deventer, D.J. Industrial Electronics N1. 2000. Le Cap : Maskew Miller Longman.

Kraft, J. Industrial Electronics N2. 2000. Le Cap : Maskew Miller Longman.

Kraft, J. Industrial Electronics N3. 2000. Le Cap : Maskew Miller Longman.

Kraft, J. Glossary. Electrical Technology. 2004. Glossaire inédit compilé par J. Kraft pour une utilisation dans l'enseignement de l'électronique industrielle sur le campus ouest de Pretoria du Tshwane South College for Further Education and Training.

Comme le nouveau Curriculum Statement for Industrial Electronics in the FET Band n'était pas encore disponible lors de la compilation du corpus, les compilateurs ont été obligés de fonder le BEDIE sur les manuels les plus récents utilisés dans l'enseignement des programmes des deux collèges, à savoir les manuels IE pour N1, N2 et N3 publiés en 2000.

En première étape, un petit corpus spécialisé sur l'électronique industrielle a été compilé, dans lequel chacune des quatre sources mentionnées ci-dessus a été traitée comme un sous-corpus. Cela a été fait en scannant le matériel à l'aide du logiciel OmniPage, puis en stockant la version électronique au format .txt (texte) ordinaire. Cela a été fait après avoir obtenu l'autorisation nécessaire des auteurs pour reproduire le texte sous forme électronique. Les tailles des différents sous-corpus au sein du corpus IE en mots-occurrences (dits « tokens ») sont présentées dans le Tableau 2.

Tableau 2 : Sous-corpus et sources

p09-01.png

## 5.2 Extraction semi-automatique des termes

Afin d'identifier et d'extraire semi-automatiquement les 500 termes appropriés à traiter dans le dictionnaire, le logiciel de requête de corpus WordSmith Tools a été utilisé, en particulier ses fonctions WordList et KeyWords. Afin d'identifier les candidats termes pour une éventuelle inclusion dans le BEDIE, la fonction WordList est appliquée en premier lieu afin de compiler une liste de mots selon la fréquence d'apparition pour chacun des quatre sous-corpus de domaines spécialisés et pour un corpus de référence plus vaste de langue générale. Comme corpus de référence, le Corpus Internet anglais de l'Université de Pretoria (PEIC) a été utilisé. Ce corpus électronique est composé de 12,5 millions de mots-occurrences (tokens) en anglais, extraits d'Internet par Rachélle Gauton. L'outil KeyWords est ensuite utilisé pour localiser et identifier les mots-clés dans les quatre sous-corpus de domaines spécialisés — les mots-clés étant ceux qui caractérisent chacun de ces textes. Afin d'identifier de tels mots-clés, les listes de mots extraites de chacun des petits corpus à usage spécialisé (sous-corpus IE 1–4) sont comparées avec celles du grand corpus général (PEIC). Les mots ayant une fréquence inhabituellement élevée dans les petits corpus spécialisés sont considérés comme 'clés' et donc comme candidats termes potentiels. Cette procédure est représentée dans le Diagramme 1.

L'hypothèse qui sous-tend l'utilisation de l'outil KeyWords dans le but d'identifier des termes appropriés pour un dictionnaire de LSP, est que les mots qui apparaissent avec une fréquence exceptionnelle dans un petit corpus à usage spécialisé, seront probablement les termes les plus importants ou clés dans ce corpus. Il convient cependant de noter que la liste KeyWords contient inévitablement du 'bruit', c'est-à-dire des éléments qui ne sont manifestement pas des termes. Une intervention manuelle est donc nécessaire pour supprimer ces éléments de la liste des termes candidats. À ce stade, l'apport d'un expert spécialisé est d'une grande valeur, car il n'est pas toujours possible pour les non-spécialistes de décider si un élément spécifique doit effectivement être considéré comme un terme dans le domaine spécifique. Pour ce projet particulier, l'assistance d'un expert en électronique industrielle attaché à la section de physique du programme de l'année de fondation à l'Université de Pretoria a été recherchée. 2

p10-01.png

Diagramme 1 : Procédure d'identification des mots-clés, c'est-à-dire des candidats potentiels à des termes

En comparant chacun des quatre sous-corpus d'IE avec le grand corpus PEIC, des mots-clés de un, deux, trois, quatre et cinq mots ont ensuite été identifiés pour chacun des sous-corpus, représentant les années d'étude N1, N2 et N3 ainsi que le glossaire séparé de termes (G). (Voir à nouveau le Diagramme 1 à cet égard.)

Ces listes de mots-clés ont ensuite été analysées (en étant filtrées, classées et sélectionnées) en utilisant le système de gestion de base de données open-source MySQL™. En gros, chacune des listes de mots-clés N1, N2 et N3 représentait une liste prioritaire de mots / termes de chacune des trois années de programme qui s'appuient sur la base de connaissances de l'apprenant. L'hypothèse de travail était qu'il y aurait une répétition des données de chaque année précédente dans les données de l'année suivante. Tout d'abord, la sortie Wordsmith Tools KeyWords pour chaque année de syllabus a été importée dans sa propre table de base de données. Une requête SQL pour extraire des termes uniques des données de la première année (c'est-à-dire N1) a été écrite et l'ensemble de résultats a été stocké dans une nouvelle table utilisée pour construire une liste consolidée de termes uniques. À partir des données de la deuxième année (c'est-à-dire N2), une requête SQL a été construite pour extraire des termes uniques qui n'existaient pas déjà dans la table des termes uniques et l'ensemble de résultats a ensuite été ajouté à la table des termes uniques. Ce processus a été répété pour les données de la troisième année (N3) ainsi que pour le glossaire séparé (G).

Une fois la liste consolidée disponible dans sa propre table de base de données, il était simple d'extraire une liste des 500 termes principaux en fonction de la valeur de keyness (élevée) des mots telle que déterminée par la fonction KeyWords de WordSmith Tools. (Comme indiqué précédemment, les mots avec une valeur de keyness élevée (positive) sont ceux dont la fréquence est inhabituellement remarquable (élevée) lorsqu'ils sont comparés aux mots d'un grand corpus de référence (de langue générale)). Les mots/termes de cette liste ont ensuite été grossièrement lemmatisés afin de ne pas compter, par exemple, les formes singulière et plurielle du même mot comme deux lemmes/mots-clés séparés. Cette procédure peut être représentée visuellement dans le Diagramme 2.

Par la suite, une tentative a été faite pour valider les 500 termes candidats identifiés en les comparant à des mots-clés extraits d'un corpus IE de 58 990 mots-occurrences (tokens) cueillis sur Internet par Rachélle Gauton (en consultation avec Philip Pare). Ce corpus, bien qu'il traite du domaine de l'électronique industrielle en général, a été compilé de manière à se concentrer également sur des textes d'IE destinés aux apprenants, bien que pas nécessairement des apprenants sud-africains. En utilisant à nouveau SQL, la liste des 500 candidats termes les plus pertinents issue du corpus spécialisé basé sur le programme enseigné dans les deux collèges de formation professionnelle et technique (FET) a été comparée à une liste de candidats termes possibles issus du corpus d'IE Internet généralement disponible afin de garantir la validité des termes. En comparant ces deux listes, on a constaté qu'un total de 333 candidats figuraient sur les deux listes. Une liste contenant les termes restants qui apparaissent dans la liste des 500 premiers termes candidats sélectionnés dans le corpus IE spécialisé, mais pas dans le corpus Internet IE généralement disponible, a ensuite été présentée au spécialiste du sujet pour commentaire. Cela a été fait pour vérifier l'acceptabilité ou non (selon le cas) de ces termes pour inclusion dans le dictionnaire LSP. Il s'agissait essentiellement d'une procédure de vérification croisée pour s'assurer que les termes ne sont pas identifiés comme candidats pour inclusion dans le dictionnaire s'ils ne sont, par exemple, plus utilisés et/ou incorrects. De la liste de termes candidats qui lui a été présentée, le spécialiste en la matière en a sélectionné 147 pour inclusion dans le BEDIE, ce qui a donné un total de 480 termes candidats simples et multiples, un nombre qui est proche de l’objectif initial de 500. Cette procédure est représentée dans le Diagramme 3.

p12-01.png

Diagramme 2: Procédure de filtrage, de classement et de sélection des mots-clés, des termes candidats potentiels, en utilisant MySQL™

Cependant, ce qui n'avait pas été pris en compte jusqu'à présent, c'est le fait que les définitions elles-mêmes génèrent plus de termes à traiter dans le dictionnaire. C'est un principe généralement accepté que les termes utilisés dans les définitions terminologiques devraient également être définis dans un dictionnaire LSP. La définition du terme capacité en (6) sert d'exemple.

(6) capacité Propriété d'un objet qui s'oppose à un changement de tension, par exemple la capacité d'un condensateur à stocker de l'énergie dans un champ électrique. La capacité dépend de la distance entre les plaques d'un condensateur, ainsi que de la surface des plaques. Plus la surface de la plaque est grande, plus la charge qui peut être stockée est grande. La capacité est mesurée en farads

Six termes, imprimés en italique, sont utilisés dans la définition. Quatre de ces termes apparaissent sur la liste de 480 termes de base, mais les deux termes plaque(s) et farad(s) n'y figurent pas. La recommandation de l’expert en la matière était que ces deux termes devaient être lemmatisés et traités. Ainsi, la définition du terme capacité a généré deux nouveaux termes à inclure dans la liste de lemmes du dictionnaire.

Une autre considération qui entre en jeu est celle de compléter les paradigmes de concepts étroitement liés. Les concepts 'proton', 'électron' et 'neutron' sont un exemple pertinent. Les termes proton et électron apparaissent tous deux dans la liste de base de 480 termes candidats, mais pas le terme neutron. Cependant, une relation conceptuelle si étroite existe entre ces trois concepts, que ce serait un grave oubli de ne pas aussi lemmatiser et traiter pleinement le terme neutron.

Par conséquent, une analyse a été faite des définitions des 100 termes avec les valeurs de keyness les plus élevées dans la liste de 480 termes de base (triées en fonction de keyness). Il a été constaté qu'un total de 28 termes supplémentaires, c'est-à-dire des termes qui n'apparaissent pas sur la liste des termes principaux, étaient générés par les définitions de ces termes, soit parce qu'ils étaient utilisés dans les définitions, soit parce qu'ils faisaient partie d'un paradigme plus large. À ce stade, il n'est pas encore clair si l'augmentation de 28% est une constante qui devrait être prise en compte par les terminologues et les lexicographes LSP lors du choix des termes à inclure dans un dictionnaire LSP pour lequel le nombre de termes à traiter est limité. Il n'est pas non plus clair si le même type d'augmentation se produirait en descendant dans la liste des termes clefs, c'est-à-dire si les définitions des 100 deuxièmes termes clefs généreraient le même pourcentage de termes supplémentaires. Une enquête plus approfondie est nécessaire avant qu'une telle augmentation puisse être prise en compte.

p14-01.png

Diagramme 3 : Procédure de validation des 500 premiers candidats termes extraits du corpus spécialisé IE (basé sur le programme enseigné dans les deux collèges FET) à l'aide de MySQL™

En résumé, la procédure globale suivie pour sélectionner les lemmes à traiter dans le dictionnaire peut être représentée visuellement comme dans le Diagramme 4.

## 6. Extraction semi-automatique d'informations définitionnelles et compilation de définitions terminologiques

Les 333 termes candidats qui apparaissent en tant que mots-clés dans le corpus IE basé sur le programme d'études enseigné dans les deux collèges FET et dans le corpus IE Internet destiné aux apprenants, ainsi que les 147 termes (de la liste des 500 premiers termes candidats extraits du corpus IE spécial basé sur le programme d'études enseigné dans les deux collèges FET) qui ont été ajoutés sur recommandation de l'expert en la matière, sont considérés comme représentant le vocabulaire de base des textes IE utilisés pour construire les corpus. Comme ces 480 candidats termes identifiés ont été triés selon leurs valeurs de keyness, des informations définitionnelles peuvent ensuite être extraites des corpus textuels en entrant chacun des candidats termes, dans l'ordre de keyness, comme nœud de recherche dans la fonction de concordancier Mots-clés dans le Contexte (KWIC) de WordSmith Tools. Les informations ainsi récupérées constituent la base des définitions terminologiques, en commençant par les 100 premiers termes clés. L'hypothèse de base qui sous-tend cette méthode est que les auteurs de textes techniques fournissent très souvent des informations de définition dans ces textes. La technique utilisée pour récupérer semi-automatiquement des informations de définition à partir de textes électroniques est décrite dans Pearson (1998: 103). Elle indique que soit des dispositifs lexicaux, soit des dispositifs syntaxiques signalent la présence d'informations définitionnelles dans les textes. Un dispositif syntaxique typique est l'utilisation de la copule, tandis que les marqueurs lexicaux typiques sont des expressions telles que is/are called, is/are known as, etc. Puisque le corpus de l'IE utilisé pour la compilation du BEDIE n'est pas étiqueté, on s'est principalement appuyé sur des marqueurs lexicaux pour l'identification des informations définitionnelles. Même ainsi, puisque le corpus de l'IE est relativement petit (91 557 tokens), le balayage manuel de toutes les lignes KWIC générées pour un mot de recherche spécifique n'est pas une tâche énorme, ainsi la recherche d'informations définitionnelles n'est pas limitée à l'identification d'informations marquées par des items lexicaux. Comparez l'exemple de (7) ci-dessous, représentant un échantillon de lignes KWIC dans lesquelles le terme électroaimant est le nœud de recherche.

(7) Échantillon de lignes KWIC avec électroaimant comme nœud de recherche

p15-01.png

En utilisant la fonctionnalité Grow de WordSmith Tools, plus de contexte entourant le nœud de recherche peut être révélé, comme indiqué dans (8).

(8) Plus de contexte entourant le nœud de recherche électroaimant tel que révélé par la fonction Grow

Comme le fer offre un meilleur chemin (perméabilité plus élevée) pour les lignes de force que l'air, la force du magnétisme est beaucoup plus grande comme le montre la figure 6.10. Un tel dispositif est connu sous le nom d'électroaimant et est largement utilisé dans la fabrication d'équipements électroniques tels que les relais, les sonnettes, les buzzers et les disjoncteurs.

rémanence Degré auquel un matériau reste aimanté après que la force magnétisante a été retirée. magnétisme résiduel Magnétisme subsistant dans le noyau d'un électroaimant après la suppression du courant de la bobine. résistance Symbolisée "R" et mesurée en ohms.

L'oxyde agit comme diélectrique pour le condensateur. Les condensateurs électrolytiques sont polarisés et doivent donc être connectés avec la polarité correcte pour éviter le claquage. électroaimant Une bobine de fil habituellement enroulée sur un noyau de fer ou d'acier doux. Lorsque le courant traverse la bobine, un champ magnétique est généré. Le noyau fournit un chemin facile pour les lignes de force magnétiques. Cela concentre le champ dans le noyau.

Pour utiliser la bobine comme un électroaimant contrôlé, elle doit être enroulée sur un noyau qui conserve peu de son magnétisme. Un relais utilise un électroaimant. Lorsque le courant traverse la bobine, le noyau de fer est magnétisé.

aimant Corps qui peut être utilisé pour attirer ou repousser les matériaux magnétiques. disjoncteur magnétique Disjoncteur qui est déclenché ou activé par l'utilisation d'un électroaimant. Bobine magnétique Spirale d'un conducteur qui est appelé un électroaimant. noyau magnétique Matériau qui existe au centre de la bobine magnétique pour soit physiquement supporter les enroulements (matériau non magnétique) soit concentrer le flux magnétique (matériau magnétique).

Sur la base des informations de définition extraites des lignes KWIC, la définition du terme électroaimant dans (9) a été formulée.

(9) électroaimant Aimant qui consiste en une bobine de fil généralement enroulée sur un noyau en fer doux ou en acier. Lorsque le courant traverse la bobine, un champ magnétique est généré. Le noyau fournit un chemin facile pour les lignes de force magnétiques. Les électroaimants sont largement utilisés dans la fabrication d'équipements électroniques tels que les sonnettes, les buzzers, les relais et les disjoncteurs.

Après que les définitions basées sur les informations extraites des lignes KWIC ont été formulées, celles-ci sont soumises à l'expert du domaine pour une vérification finale du contenu. À ce stade du processus de compilation, l'apport de l'expert du domaine est essentiel, puisque le lexicographe — n'étant pas un expert en électronique industrielle — n'a aucun moyen de juger si les caractéristiques saillantes d'un concept particulier avaient effectivement été mises en évidence par le corpus. Si nécessaire, les définitions sont ensuite révisées. Comparez à cet égard l'exemple (10), où (a) est la définition compilée par le lexicographe, basée sur les informations définitoires extraites du corpus, et (b) est la définition telle que révisée par l'expert.

(10) (a) diode tunnel Dispositif semi-conducteur qui présentera une résistance négative entre les valeurs de 0,2 volts et 0,4 volts lorsqu'il est polarisé en direct. Il a un courant tunnel de crête faible et est utilisé comme redresseur basse tension polarisé en sens inverse.

(b) diode à effet tunnel Dispositif à semi-conducteur qui présente une résistance négative entre les valeurs d'environ 0,2 volt et 0,4 volt lorsqu'il est polarisé en direct. Il est généralement utilisé comme commutateur à grande vitesse et dans les circuits oscillateurs à haute fréquence. Il s'agit de circuits utilisés pour produire des courants alternatifs à haute fréquence. Il a été inventé par Leo Esaki en 1958.

Dans les cas où aucune information définitoire ne peut être récupérée à partir du corpus, les définitions sont fournies par l'expert du domaine concerné.

L'un des principaux avantages de la procédure décrite ci-dessus est qu'elle sollicite très peu les connaissances du terminologue/lexicographe LSP dans le domaine particulier. La récupération des informations définitionnelles à partir du corpus est dans une large mesure un processus mécanique. En outre, les exigences en matière de temps et de contribution de l'expert en la matière sont également atténuées, ce qui pourrait rendre les experts plus enclins à participer à de tels projets.

## 7. Traduction des termes et des définitions

Après vérification finale par l'expert en la matière, la liste des lemmes et leurs définitions sont remises au traducteur pour les traduire en sotho du nord. Comme indiqué dans l'introduction, une discussion du processus de traduction ne relève pas du cadre de cet article et ne sera donc pas abordée ici.

## 8. Conclusion

Dans cet article, une approche possible de la compilation d'un dictionnaire LSP a été discutée en présentant la planification et la conception du BEDIE comme un cas concret.

La principale contribution de cet article au domaine de la lexicographie (corpus), et spécifiquement à la discipline de la lexicographie (corpus) LSP, est qu'il détaille une approche très efficace et fonctionnelle pour la sélection des lemmes et l'extraction ultérieure de l'information de définition pour un dictionnaire LSP de la manière la plus efficace (c'est-à-dire assistée par ordinateur par opposition à manuelle) en utilisant diverses fonctionnalités de logiciels (à usage général) tels que WordSmith Tools et MySQL ™.

## Notes

1. Le numéro de page cité dans cet exemple est un numéro fictif, ajouté à titre d'illustration.

2. Nous tenons à exprimer nos remerciements à Phillip Pare, qui a sans relâche partagé son temps et son expertise avec nous. Sans son apport, ce projet n'aurait pas été possible.

## Notes

## Bibliographie

Bergenholtz, H. and S. Tarp (Eds.). 1995. Manual of Specialised Lexicography: The Preparation of Specialised Dictionaries. Amsterdam/Philadelphia: John Benjamins.

Gauton, R., E. Taljard, T.A. Mabasa and L.F. Netshitomboni. Forthcoming. Translating Technical (LSP) Texts into the Official South African Languages: A Corpus-based Investigation of Translators' Strategies. (To be submitted to Language Matters).

Gouws, R.H. and D.J. Prinsloo. 2005. Principles and Practice of South African Lexicography. Stellenbosch: SUN PReSS.

Kraft, J. 2000. Industrial Electronics N2. Cape Town: Maskew Miller Longman.

Kraft, J. 2000. Industrial Electronics N3. Cape Town: Maskew Miller Longman.

Kraft, J. 2004. Glossary. Electrical Technology. Unpublished glossary used in the teaching of Industrial Electronics at the Pretoria West Campus of the Tshwane South College for Further Education and Training.

MySQL™ Version 5.0.1. Available from http://www.mysql.com.

OmniPage. Available from http://www.nuance.com.

Pearson, J. 1998. Terms in Context. Amsterdam: John Benjamins.

Scott, M. 1999. WordSmith Tools Version 3. Oxford: Oxford University Press. Also available from http://www.lexically.net/wordsmith/index.html.

Shreve, G.M. 2001. Terminological Aspects of Text Production. Wright, Sue Ellen and Gerhard Budin (Eds.). 2001. Handbook of Terminology Management. Volume 2. Application-Oriented Terminology Management: 772-787. Amsterdam: John Benjamins.

Van Deventer, D.J. 2000. Industrial Electronics N1. Cape Town: Maskew Miller Longman.

Webb, V.N. 2005. Report on the Project Language, Educational Effectiveness and Economic Outcomes. Submitted to the Swiss Development Agency. Pretoria: University of Pretoria, CentRePoL.
