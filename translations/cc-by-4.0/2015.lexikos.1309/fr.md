> Machine translation (fr) of "Semi-automatic Term Extraction for an isiZulu Linguistic Terms Dictionary" by Langa Khumalo, https://lexikos.journals.ac.za/pub/article/view/1309, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Extraction semi-automatique de termes pour un dictionnaire de termes linguistiques isiZulu

Langa Khumalo

**Affiliations**  
Langa Khumalo, Linguistics Program, School of Arts, University of  
KwaZulu-Natal, South Africa ()

## Résumé

L'Université du KwaZulu-Natal (UKZN) compile une série de dictionnaires de Langue de Spécialité (LSP) pour divers domaines spécialisés, conformément à sa politique et son plan linguistique. L'accent de cet article porte sur l'extraction de termes pour les mots dans le domaine de la linguistique. Cet article promeut l'utilisation de l'analyse de fréquence et de l'analyse de mots-clés comme stratégies pour extraire des termes pour la compilation du dictionnaire des termes linguistiques isiZulu. L'étude utilise le corpus national isiZulu (INC) d'environ 1,2 million de tokens comme corpus de référence ainsi qu'un corpus LSP d'environ 100 000 tokens comme corpus d'étude. L'étude est analysée à l'aide d'un outil logiciel appelé WordSmith Tools (version 6). WordSmith Tools (ci-après WS Tools) est une suite intégrée de trois programmes principaux, qui incluent WordList, Concord et Keywords, utilisés pour analyser les mots et les schémas de mots dans tout texte donné. En utilisant le logiciel WS Tools, de nombreuses recherches qualitatives et quantitatives peuvent être effectuées dans la langue. Au cœur de cette étude se trouve une détermination computationnelle de quels mots sont typiques du domaine linguistique en isiZulu et se démarquent donc comme candidats préférés pour la sélection de mots d'entrée. Ainsi, l'étude utilise la méthode de la linguistique de corpus comme base pour l'analyse théorique. L'avantage d'une telle approche théorique est qu'un corpus est stocké et interrogé au moyen d'un ordinateur et de logiciels informatiques, ce qui facilite la recherche, le tri et le comptage des éléments, soit comme base pour la description linguistique, soit pour aborder des problèmes et des questions liés à la langue. En utilisant le logiciel WS Tools, l'étude montre que l'extraction de termes pour le dictionnaire isiZulu des termes linguistiques est réalisée en suivant des techniques computationnelles fiables en lexicographie de corpus.

## Mots-clés

EXTRACTION DE TERMES, CORPUS DE LGP, CORPUS DE LSP, WORDSMITH TOOLS, FRÉQUENCE, LISTE DE MOTS, CONCORD, keyness, LEXICOGRAPHIE, LEXICOGRAPHIE DE CORPUS, SÉLECTION DES MOTS-VEDETTES, DICTIONNAIRE DE LSP

Opsomming: Semi-outomatiese term-onttrekking vir 'n isiZulu taalkundige termwoordeboek. Die Universiteit van KwaZulu-Natal (UKZN) is besig met die samestelling van 'n reeks Taal vir Spesiale Doeleindes (TSD)-woordeboeke vir verskeie gespesialiseerde vakgebiede wat strook met hul taalbeleid en -plan. Die fokus van hierdie artikel is die termontrekking vir woorde in die vakgebied taalkunde. Die gebruik van frekwensieanalise en sleutelwoordanalise as strategieë in die samestelling van die isiZulu taalkundige termwoordeboek word bevorder. Die studie gebruik die isiZulu National Corpus (INC) van ongeveer 1,2 miljoen items as 'n verwysingskorpus asook 'n TSD-korpus van ongeveer 100,000 items as 'n studiekorpus. Die studie is ontleed met behulp van 'n sagteware nutsprogam, WordSmith Tools (weergawe 6). WordSmith Tools (voortaan WS Tools) is 'n geïntegreerde programsuite bestaande uit drie hoofprogramme, wat WordList, Concord en Keywords insluit, en wat gebruik word in die analise van woorde en woordpatrone in enige gegewe teks. Met behulp van die WS Tools-sagteware kan baie kwalitatiewe en kwantitatiewe navorsing in die taal gedoen word. Sentraal in hierdie studie is 'n rekenaarmatige bepaling van watter woorde verteenwoordigend is van die isiZulu-taalkundige domein en daarom voorkeur geniet by trefwoordseleksie. Sodoende word die korpuslinguistiekmetode as basis vir teoretiese analise gebruik. Die voordeel verbonde aan so 'n teoretiese benadering is dat 'n korpus gestoor en geraadpleeg word deur middel van 'n rekenaar en rekenaarsagteware, wat dit maklik maak om items te vind, te sorteer en te tel, óf as basis vir taalkundige beskrywing óf om taalkundig verwante kwessies en probleme aan te spreek. Deur gebruik te maak van WS Tools-sagteware, toon die studie dat term-on-trekking vir die isiZulu taalkundige termwoordeboek gedoen word deur betroubare rekenaarmatige tegnieke in korpusleksikografie te volg.

Sleutelwoorde: TERM-ONTTREKKING, TAD-KORPUS, TSD-KORPUS, WORDSMITH TOOLS, FREKWENSIE, WOORDELYS, KONGRUENSIE, SLEUTELSTATUS, LEKSIKOGRAFIE, KORPUSLEKSIKOGRAFIE, TREFWOORDSELEKSIE, TSD-WOORDEBOEK

## 1. Introduction

L'Université du KwaZulu-Natal (UKZN) compile une série de dictionnaires de langues à des fins spéciales pour divers domaines spécialisés conformément à sa politique et à son plan linguistiques (Khumalo 2014: 1). La politique et le plan linguistiques de l'Université du KwaZulu-Natal (UKZN) sont entièrement éclairés par la constitution largement acclamée du pays, qui consacre le multilinguisme et prévoit que chaque langue officielle doit jouir d'une parité d'estime et doit être traitée équitablement. Conformément aux dispositions consignées dans la constitution sud-africaine section 6 (sous-section 2 et 4), la politique linguistique dans l'éducation de 1997, et en accord avec le cadre tel qu'exposé dans la politique linguistique pour l'enseignement supérieur de 2002, et en cohérence avec la loi sur l'utilisation des langues officielles de 2012, l'UKZN s'identifie aux objectifs de la politique linguistique multilingue de l'Afrique du Sud et cherche à être un acteur clé dans la mise en œuvre réussie de cette politique. Conséquemment à ces dispositions statutaires, l'UKZN a formulé cet engagement à travers sa politique et son plan linguistique, qui a été approuvé pour la première fois par le Sénat le 2 août 2006. La politique et le plan linguistiques ont récemment été révisés et approuvés par le Sénat en novembre 2014.

UKZN a en outre pris la décision consciente et pratique de développer isiZulu à travers son cadre de bilinguisme fonctionnel. Grâce à ce cadre, il reconnaît l'anglais comme la langue principale de son programme académique et s'engage à développer et à intellectualiser l'isiZulu pour en faire une langue d'administration, d'enseignement et d'apprentissage, d'innovation et de science. À cette fin, un plan linguistique détaillé suivi et évalué par le Conseil des langues de l'Université (ULB) est en place, et un programme linguistique pratique a été mis en place par le Bureau de planification et de développement linguistique de l'Université (ULPDO) afin de rendre pleinement opérationnelle la politique linguistique de l'Université.

L'un des principaux objectifs de la politique linguistique de UKZN est d'atteindre pour isiZulu le statut institutionnel et académique de l'anglais en fournissant des facilités pour permettre l'utilisation de isiZulu comme langue d'apprentissage, d'enseignement, de recherche et d'administration à long terme. En conséquence de ces objectifs et d'autres objectifs de la politique linguistique, il y a eu un programme massif de développement de la langue, qui est la construction du corpus de l'isiZulu et le développement de la terminologie de l'isiZulu, qui sont liés à l'intellectualisation de l'isiZulu. Les travaux de construction du Corpus national isiZulu (INC) ont débuté au cours du dernier trimestre de 2014. L'INC a été piloté en novembre 2014 à 1, 1 million de jetons et s'élève maintenant à un peu moins de 2 millions. Le développement de la terminologie a eu lieu à travers des processus statutaires ardus et intensifs en ressources de consultation, de vérification, d'authentification et de normalisation. La terminologie qui a été normalisée et approuvée par le isiZulu National Language Body comprend la terminologie pour l'architecture, l'anatomie, l'informatique, les relations d'entreprise, les sciences de l'environnement, le droit et les soins infirmiers. Un total de 1863 termes sont maintenant dans la isiZulu Term Bank. L'impératif de fournir un outil d'enseignement et d'apprentissage sous la forme de dictionnaires spécifiques à la discipline a donc été exprimé. Ceux-ci renforceront la capacité cognitive du personnel et des étudiants à accéder à un phénomène scientifique autrement complexe, qui a jusqu'à présent contribué à la performance négative des étudiants. Les dictionnaires spécialisés sont ceux qui couvrent un ensemble relativement restreint de phénomènes. Ce type de dictionnaire couvre la terminologie d'un domaine ou d'une discipline particulière. On l'appelle aussi un dictionnaire LSP, qui est l'abréviation de Language for Special Purposes. Dans cet article, nous discutons de l'extraction de termes pour un dictionnaire de termes linguistiques isiZulu en utilisant une méthode de linguistique de corpus.

## 2. Méthode de la linguistique de corpus

L’étude utilise la méthode de la linguistique de corpus comme base d’analyse théorique. Selon Sinclair (2005), un corpus est "une collection de morceaux de texte linguistique sous forme électronique, sélectionnés selon des critères externes pour représenter, autant que possible, une langue ou une variété linguistique comme source de données pour la recherche linguistique." L'avantage d'une telle approche théorique est que «[...] un corpus [est] stocké dans un ordinateur, il est facile de trouver, de trier et de compter les éléments, soit comme base pour la description linguistique, soit pour aborder les questions et les problèmes liés à la langue» (Kennedy 1998: 11). Un corpus est donc une collection de textes naturels dérivés de l'utilisation du langage de la vie réelle sous forme écrite ou orale, qui est ensuite traitée, stockée et accessible au moyen d'ordinateurs. Un tel corpus est alors utile comme base pour enquêter sur l'utilisation de la langue et pour développer des dictionnaires, des correcteurs orthographiques et d'autres technologies du langage humain (HLT).

L'approche que nous défendons dans cette étude est une approche linguistique de corpus. Nous utilisons un corpus de langue générale (dit LGP) comme corpus de référence (RC) et un corpus de langue de spécialité (dit LSP) comme corpus d'analyse (AC). Le RC est un corpus non technique, tandis que l'AC est un corpus technique spécifique au domaine. Le corpus LSP utilisé dans cette étude comprend les deux principaux manuels de grammaire isiZulu Uhlelo lwesiZulu, et Izikhali zabaqeqeshi nabafundi, une collection de notes de cours de grammaire isiZulu des universitaires de l’École des Arts et de l’École d’Éducation de l’UKZN, et des documents linguistiques en ligne en isiZulu. En utilisant ces deux corpus qui sont assez différents en termes de contenu, nous comparons le comportement des unités lexicales et identifions les unités lexicales qui sont spécifiques à l’AC.

Afin d'expliciter davantage le corpus LSP, Lynne Bowker (2002 : 45) affirme que le corpus LSP est celui qui "se concentre sur un aspect particulier d'une langue. Il pourrait être restreint au LSP d'un domaine spécifique, à un type de texte particulier, à une variété linguistique particulière ou à la langue utilisée par les membres d'un certain groupe démographique (par exemple, les adolescents). En raison de sa nature spécialisée, un tel corpus ne peut pas être utilisé pour faire des observations sur la langue en général. Cependant, les corpus de référence généraux et les corpus à usage spécifique peuvent être utilisés de manière comparative pour identifier les caractéristiques d'une langue spécialisée qui diffèrent de la langue générale …"

Les avantages des corpus LSP sont qu'ils contiennent une multitude d'informations d'utilisation authentiques. Puisque les corpus de LSP sont constitués de textes rédigés par des experts du domaine, les chercheurs disposent d'un ensemble de preuves concernant la fonction et l'usage des mots et expressions dans la LSP du domaine. Avec l'aide d'outils d'analyse de corpus, il devient possible de trier ces contextes afin que des modèles significatifs soient révélés. Un corpus LSP contient essentiellement des milliers de mots qui ont été écrits par des experts du domaine et, en tant que tel, il peut être considéré comme représentant des connaissances d'experts distillées.

Le RC utilisé dans cette étude est un corpus LGP contenant 1 186 675 mots. La taille du RC, bien que toujours modeste, peut garantir que les articles couvrent un large éventail de sujets et que leur contenu est hétérogène. En revanche, l'AC est spécifique à la discipline et se concentre exclusivement sur la linguistique. L'AC est un corpus LSP contenant 111 922 mots, qui comprend deux manuels de grammaire de base en isiZulu et une collection de notes sur l'enseignement de la structure grammaticale de l'isiZulu.

Notre étude est analysée à travers l'utilisation d'un outil logiciel appelé WordSmith Tools (version 6). WordSmith Tools (ci-après WS Tools) est une suite intégrée de trois programmes principaux, qui incluent WordList, Concord et Keywords, utilisés pour analyser les mots et les motifs de mots dans un texte donné. WS Tools a été développé par Mike Scott, qui avait précédemment travaillé avec Tim Jones pour développer MicroConcord. WS Tools a été publié pour la première fois en 1996 et la version actuelle (version 6.0) a été publiée en 2011. L'outil Liste de mots peut être utilisé pour produire des listes de mots ou des listes de groupes de mots à partir d'un texte et afficher les résultats par ordre alphabétique ou par ordre de fréquence. Il peut également calculer la répartition des mots dans une variété de textes. L’outil Concord peut donner n’importe quel mot ou phrase dans son contexte – afin que l’on puisse étudier son co-texte, c’est-à-dire voir quels autres mots apparaissent à proximité. L'outil Keywords calcule les mots qui sont clés dans un texte, c'est-à-dire, utilisés beaucoup plus fréquemment ou beaucoup moins fréquemment dans un corpus donné (par exemple le corpus LSP) que prévu en termes de corpus général de la langue (par exemple l'INC). En utilisant le logiciel WS Tools, de nombreuses recherches qualitatives et quantitatives peuvent être effectuées dans la langue. Le tableau 1 ci-dessous montre les principales caractéristiques des WS Tools telles que décrites ci-dessus.

Tableau 1 : WordSmith Tools (version 6)

p05-01.png

Au cœur de cette étude se trouve donc une détermination computationnelle des mots typiques du domaine linguistique en isiZulu et qui, par conséquent, se démarquent comme candidats préférés pour la sélection des entrées. À l'aide du logiciel WS Tools, l'étude effectuera ce qui suit. L'auteur effectuera une liste de fréquence pour déterminer les mots les plus fréquents dans le corpus LSP. Une liste de fréquence fournit un ensemble de différents types de mots, de tokens ou de formes qui constituent un corpus. Ceux-ci peuvent être listés du token le plus fréquent aux hapax legomena (c'est-à-dire les formes qui n'apparaissent qu'une seule fois dans un corpus donné) ou vice versa. Les listes de fréquence sont un outil puissant en lexicographie de corpus. Elles guident les lexicographes sur les mots à inclure dans un dictionnaire. Les listes de fréquence fournissent également aux développeurs de matériel d'enseignement de langue seconde les mots, phrases et expressions les plus pertinents à enseigner. Dans cette étude, une liste de fréquence apporte un éclairage plus approfondi sur les mots les plus courants dans le domaine linguistique isiZulu. Ces mots peuvent être ceux qui caractérisent typiquement le domaine. Selon Kilgarriff (1997 : 135) « Plus il est commun, plus il est important de le connaître. »

## 3. Extraction de termes

L'accent de cette étude est mis sur l'extraction de termes pour les mots dans le domaine de la linguistique. L’extraction de termes désigne l’exploration ou la récupération automatique de termes pertinents à partir d’un corpus donné. L'extraction de termes reste un défi pour quiconque s'intéresse à la recherche d'information spécifique au domaine (Jacquemin 2001); (Bourigault et al. 2001); (Drouin n.d.). L'objectif de cette étude est d'extraire les mots qui sont typiques du domaine linguistique isiZulu. Nous utilisons l'outil de mots-clés dans la version 6 de WS pour extraire les termes linguistiques. L'objectif principal est de réduire (non d'éliminer) la quantité de bruit dans la liste des termes candidats.

## 4. Analyse de fréquence

Il est crucial d'affirmer l'observation de Summers (1996: 261) selon laquelle «tous les aspects de la lexicographie sont influencés par la fréquence». Ceci est particulièrement crucial dans la sélection des mots candidats à l'inclusion dans un dictionnaire. La sélection des mots-vedettes est éclairée par la fréquence grâce à une analyse statistique. Nous fondons notre analyse sur les 100 mots les plus fréquents en supposant que ce seraient les mots les plus typiquement utilisés. La liste de mots va du mot le plus fréquent au mot le moins fréquent dans un ordre décroissant. Les mots les plus fréquents dans l'AC sont donnés dans le Tableau 2. N représente le nombre que le mot occupe dans la liste de mots, et Freq. est le nombre de fois qu'un mot apparaît dans le corpus.

Tableau 2 : 100 tokens les plus fréquents

p06-01.png

p06-02.png

p07-01.png

p07-02.png

Le tableau 2 montre que les dix mots les plus fréquents dans l'AC sont ukuthi, noma, bese, kodwa, lapho, futhi, ngoba, nje, ke, et ukuba. Tous ces mots sont des mots fonctionnels ou grammaticaux, qui appartiennent à une classe fermée de mots. Les classes fermées de mots incluent les accords, les pronoms, les numéraux, les connecteurs, etc. Cette liste de dix mots les plus fréquents n'est pas unique, car les mots fonctionnels dominent généralement toutes les listes de fréquence. Il est donc courant que les mots fonctionnels soient retirés de la liste de mots afin de conserver les mots de contenu. Le tableau 3 ci-dessous montre la liste des 100 tokens les plus fréquents après avoir exclu les mots fonctionnels.

p07-03.png

Tableau 3 : 100 tokens les plus fréquents à l'exclusion des mots fonctionnels

p07-04.png

p08-01.png

p08-02.png

p09-01.png

p09-02.png

Le tableau 3 présente les mêmes données que le tableau 2, à l'exclusion des mots de fonction. La suppression des mots fonctionnels révèle les mots de contenu qui pourraient définir le genre. La liste des mots de contenu révèle clairement le genre de la linguistique. Par exemple u, e, o ; (voyelles) ; isibonelo (exemple) ; ulimi (langue), amabizo (noms) ; indlela (mode), ubunye (singulier) etc. sont des mots linguistiques typiques. La liste de fréquence a quelque peu aidé à isoler les mots qui sont typiques. Les autres mots de la liste des 100 premiers mots ne sont pas spécifiques à la discipline. De tels mots incluent ngoba, umuntu, ngaye et autres. Ce n'est pas inhabituel puisque les 100 mots les plus fréquents ne sont pas isolés selon une mesure qui isole les mots typiques d'un texte. Afin d'atteindre cet objectif, nous utilisons l'analyse des mots-clés.

## 5. Analyse des mots-clés

Nous utilisons l'analyse des mots-clés afin d'identifier les mots particuliers au domaine de la linguistique isiZulu. Cela est réalisé par le calcul de la keyness, qui isole les mots qui sont clés pour l'AC. Selon Mike Scott (2006: 92) la keyness est "calculée en comparant la fréquence de chaque mot dans la liste de mots du texte étudié avec la fréquence du même mot dans la liste de mots de référence." Les calculs sont effectués à l'aide de l'outil Mot-clé de WS Tools. Le résultat est une liste de mots-clés, ou de mots dont les fréquences sont plus élevées dans l'AC que dans le RC. Le tableau 4 ci-dessous montre les 100 mots les plus typiques du domaine linguistique extraits par l'outil Keyness.

Tableau 4: Top 100 des jetons linguistiques

p09-03.png

p10-01.png

p11-01.png

## 6. Discussion

Les 100 mots-clés du tableau 4 sont un reflet plus typique de la discipline linguistique lorsqu'ils sont juxtaposés à ceux du tableau 3. L’outil de keyness a réussi à extraire du corpus des termes qui sont clés dans le domaine de la linguistique. La liste comprend les voyelles a, e, i, o, u, (3, 11, 2, 38, 13) ; la langue ulimi (5) ; la voyelle unkamisa (9) ; le singulier ubunye (14), dans une phrase emshweni (15) ; la classe nominale isigaba (16), la consonne sourde ongenazwi (18) ; le nom ibizo (19) les noms amabizo (20) ; les consonnes ongwaqa (39) ; le mode indicatif eqondisayo (53) ; les accords izivumelwano (59) ; le copulatif isibanjalo (63) le son de clic ungwaqabathwa (68) ; la cavité umgudu (80) ; le ton iphimbo (87) ; le subjectival senhloko (96) ; etc.

La liste des 100 premiers mots suggère que l'analyse de la keyness est cruciale pour isoler les données spécifiques au domaine. Les résultats de ces expériences sont utiles car les candidats potentiels pour la sélection des entrées sont mis en évidence. L'étude a montré que l'extraction de terme pour le dictionnaire isiZulu de termes linguistiques se fait en suivant des techniques de calcul fiables en lexicographie de corpus.

## 7. Conclusion

Nous avons exploré l'analyse de fréquence et de mots-clés dans la génération de candidats spécifiques au domaine pour la sélection de mots d'entrée. L'utilisation d'une telle approche statistique est plus rapide, fiable et exempte d'erreur ou de biais humains. Il est clair d'après l'étude que les corpus sont utiles pour améliorer la microstructure du dictionnaire et que la liste de keyness servira de base pour la sélection des mots d'entrée du dictionnaire des termes linguistiques isiZulu. L'extraction de termes réduit ainsi la quantité de bruit dans la liste des termes candidats. L'intuition du locuteur natif est utilisée pour compléter cette ressource informatique vitale.

## Notes

* Cet article a été présenté sous forme de communication à la Vingtième Conférence annuelle internationale de l'Association africaine de lexicographie (AFRILEX), qui a été organisée par l'Université de KwaZulu-Natal, Durban, Afrique du Sud, du 6 au 8 juillet 2015.

## Références

Bourigault, D. et al. 2001. Recent Advances in Computational Terminology. Amsterdam/Philadelphia: John Benjamins.

Jacquemin, C. 2001. Spotting and Discovering Terms through Natural Language Processing. Cambridge, MA: MIT Press.

Kennedy, G.D. 1998. An Introduction to Corpus Linguistics. London/New York: Longman.

Khumalo, L. 2014. Developing an isiZulu Dictionary of Linguistics Terms: Challenges and Prospects. Unpublished paper presented at the Nineteenth Annual International Conference of the African Association for Lexicography (AFRILEX), which was hosted by the Research Unit for Language and Literature in the SA Context, North-West University, Potchefstroom Campus, Potchefstroom, South Africa, 1–3 July 2014.

Kilgarriff, A. 1997. Putting Frequencies in the Dictionary. International Journal of Lexicography 10(2): 135-155.

Scott, M. 2004–2006. Oxford WordSmith Tools Version 4. Oxford: Oxford University Press.

Sinclair, J. 2005. Corpus and Text: Basic Principles.

Wynne, M. (Ed.). Developing Linguistic Corpora: A Guide to Good Practice: 1-16. Oxford: Oxbow Books. Available online from http://ahds.ac.uk/linguistic-corpora/ [Accessed 20 October 2005].

Summers, D. 1996. Computer Lexicography: The Importance of Representativeness in Relation to Frequency.

Thomas, J. and M. Short (Eds.). 1996. Using Corpora for Language Research: Studies in Honour of Geoffrey Leech: 260-266. London/New York: Longman.
