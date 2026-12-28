> Machine translation (fr) of "Learner Features in a New Corpus-based Swahili Dictionary" by Beata Wójtowicz, https://lexikos.journals.ac.za/pub/article/view/1343, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Caractéristiques de l'apprenant dans un nouveau dictionnaire swahili basé sur un corpus

Beata Wójtowicz

**Affiliations**  
Beata Wójtowicz, Department of African Languages and Cultures,  
University of Warsaw, Warsaw, Poland ()

## Résumé

En ce qui concerne les dictionnaires de la langue swahili publiés traditionnellement, tout au long de la longue histoire de la lexicographie swahili, la plupart des nouveaux dictionnaires ont été basés sur leurs prédécesseurs. Jusqu'à présent, le seul dictionnaire innovant imprimé de manière traditionnelle et basé sur un corpus a été publié par des chercheurs finlandais (Abdulla et al. 2002). Ce dictionnaire tire parti du Helsinki Corpus of Swahili (HCS 2004) et a été une source d'inspiration pour le nouveau projet de dictionnaire swahili–polonais décrit dans cet article. La paire de langues swahili–polonais, qui peut sans conteste être qualifiée de peu dotée, ne possède pas beaucoup d'antécédents lexicographiques sur lesquels un nouveau dictionnaire pourrait être basé. Par conséquent, le nouveau dictionnaire repose sur les données du corpus swahili.

Dans cet article, nous présentons un nouveau dictionnaire Swahili-polonais basé sur un corpus qui a été publié en ligne et imprimé. L'article introduit les ressources utilisées pour construire le dictionnaire, ses caractéristiques orientées vers les apprenants et ses hypothèses grammaticales, avec un accent sur l'idée de la visualisation des hiérarchies dérivationnelles.

## Mots-clés

SWAHILI, POLONAIS, LEXICOGRAPHIE BILINGUE, PROJET DE DICTIONNAIRE, LEXICOGRAPHIE À BASE DE CORPUS

Opsomming: Aanleerderskenmerke in 'n Nuwe Korpusgebaseerde Swahiliwoordeboek. Dwarsdeur die lang geskiedenis van Swahilileksikografie is die meeste nuwe woordeboeke, veral tradisioneel gepubliseerde Swahili taalwoordeboeke, op hulle voorgangers gebaseer. Tot dusver is die enigste innoverende tradisioneel gedrukte korpusgebaseerde woordeboek gepubliseer deur Finse vakkundiges (Abdulla et al. 2002). Hierdie woordeboek trek voordeel uit die Helsinki Korpus van Swahili" (HCS 2004) en was 'n inspirasie vir die nuwe Swahili–Poolse woordeboekprojek wat in hierdie artikel beskryf word. Die Swahili–Poolse taalpaar, wat sonder twyfel beskryf kan word as gebrekkig aan hulpbronne, het nie baie leksikografiese voorgangers waarop 'n nuwe woordeboek gebaseer kan word nie. Daarom maak die nuwe woordeboek staat op data uit die Swahilikorpus.

In hierdie artikel lê ons 'n nuwe, korpusgebaseerde Swahili–Poolse woordeboek voor wat aanlyn gepubliseer sowel as gedruk is. Die artikel stel die bronne bekend wat gebruik is om die woordeboek op te bou, sy aanleerdersgerigte kenmerke en taalkundige veronderstellings, met 'n fokus op die begrip van visualisering van afleidingshiërargieë.

Sleutelwoorde: SWAHILI, POOLS, TWEETALIGE LEKSIKOGRAFIE, WOORDEBOEKPROJEK, KORPUSGEBASEERDE LEKSIKOGRAFIE

## 1. Introduction

Le swahili est l'une des principales langues d'Afrique. C'est la langue la plus utilisée en Afrique subsaharienne, avec des dizaines de millions de personnes l'utilisant comme lingua franca dans toute la région de l'Afrique de l'Est. C'est la langue nationale et officielle du Kenya et de la Tanzanie (aux côtés de l'anglais). En raison de son statut, du nombre de locuteurs et de l'intérêt des chercheurs, de nombreux dictionnaires swahili ont été compilés dans le monde entier, avec des dictionnaires électroniques (en ligne) qui ont rejoint le marché dans les années 1990.

À la fois dans les universités européennes et américaines, les langues africaines sont reconnues comme des langues moins couramment enseignées. Cela va souvent de pair avec une pénurie de matériel lexicographique et pédagogique. Il en va de même pour le swahili dans les parties du monde non anglophones. Bien que le swahili ait été enseigné aux côtés du haoussa à l'Université de Varsovie en Pologne depuis les années 1960, peu de ressources pédagogiques ont été compilées durant cette période.

Bien que de nombreux dictionnaires bilingues swahilis existent, la seule publication de ce type ciblant le polonais était le petit dictionnaire swahili–polonais et polonais–swahili de Stopa et Garlicki (1966), qui est épuisé depuis un certain nombre d'années. Alors que les étudiants peuvent se débrouiller avec divers manuels en anglais disponibles pour étudier le swahili, ils trouvent cela difficile sans accès à un dictionnaire bilingue dans leur langue maternelle, en particulier pendant les premières années de leurs études. Jusqu'à récemment, les étudiants polonais étaient contraints d'utiliser des dictionnaires non polonais qui ne sont pas facilement disponibles à l'achat. Par conséquent, ils ont souvent profité de diverses ressources disponibles sur Internet. Deux dictionnaires électroniques swahili–anglais étaient particulièrement populaires et largement utilisés : pendant des années, il s'agissait notamment du Internet Living Swahili Dictionary 1 – le plus grand dictionnaire de ce type et initiative en ligne communautaire qui a maintenant évolué pour devenir le Global Online Living Dictionary, ainsi que du TshwaneDJe Swahili–English Dictionary 2 (Hillewaert et al. 2012) – le premier, et jusqu'à présent le seul, dictionnaire électronique en ligne swahili piloté par un corpus. Bien que le Internet Living Swahili Dictionary ait contenu plus de 50 mille entrées et ait été le dictionnaire leader pendant des années, il a souffert en raison du mode communautaire de sa création. Il avait tendance à énumérer de nombreuses significations mineures de l'entrée d'une manière non triée parmi les plus importantes (fréquentes), ce que les apprenants débutants trouvaient souvent trompeur. Le dictionnaire TshwaneDJe swahili-anglais est reconnu par les étudiants polonais comme le meilleur dictionnaire de swahili à l’heure actuelle. Il s'agit du premier dictionnaire du swahili fondé sur un corpus, avec une nouvelle approche de la lemmatisation des mots-vedettes (cf. De Schryver et al. 2006). Le contenu est basé sur des données de corpus web (comme les auteurs le décrivent eux-mêmes, un corpus swahili équilibré et représentatif d'environ quinze millions de mots (De Schryver et al. 2006: 70)).

En ce qui concerne les dictionnaires traditionnellement publiés, tout au long de la longue histoire de la lexicographie swahilie, la plupart des nouveaux dictionnaires ont été basés sur leurs prédécesseurs; jusqu'à présent, le seul dictionnaire innovant basé sur un corpus a été publié par des chercheurs finlandais (Abdulla et al., 2002). Il était basé sur des données du Helsinki Corpus of Swahili, le seul corpus électronique de la langue annoté et disponible au public, avec un accès gratuit pour les chercheurs. Ce dictionnaire a été une source d'inspiration pour le projet décrit dans cet article.

## 2. Le nouveau projet de dictionnaire swahili–polonais

Au cours des dernières années, nous avons observé un intérêt croissant pour les études africaines à l'Université de Varsovie, en particulier dans le domaine des études de langue swahili.

Compte tenu de l'intérêt croissant pour l'apprentissage du swahili, du fait que les dictionnaires de swahili ne sont pas facilement disponibles à l'achat en Pologne, et que le seul dictionnaire swahili–polonais est désormais simplement obsolète, la compilation d'un nouveau dictionnaire swahili–polonais (et polonais–swahili) est devenue une nécessité. En raison de la pénurie de matériel éducatif, un nouveau projet impliquant la création d'un dictionnaire a été proposé par le Département des langues africaines et des cultures, et l'idée a ensuite été approuvée par le ministère polonais de la Science.

Le projet visait à créer un nouveau dictionnaire qui serait développé conformément aux pratiques lexicographiques récentes. Par conséquent, la macrostructure ainsi que la description des entrées sont basées sur des données de corpus du Helsinki Corpus of Swahili (HCS 2004). La version électronique du dictionnaire 3, qui est discutée dans cet article, est prioritaire par rapport à la version imprimée qui a également déjà été publiée (Wójtowicz 2013). L'accent dans cet article est mis sur la direction swahili-polonais, car la partie en langue inverse dans la version électronique du dictionnaire est livrée sous la forme d'un index structuré - un standard dans ce type de ressource.

Le dictionnaire s'adresse principalement aux étudiants polonais du swahili. Les autres groupes cibles comprennent les touristes visitant l'Afrique de l'Est et toute personne intéressée par la langue et la culture swahili. Les besoins de ces trois groupes se chevauchent en partie puisque le programme d'études africaines axé sur la culture permet aux étudiants de première année d'acquérir le vocabulaire nécessaire à l'interaction quotidienne avec les locuteurs natifs du swahili.

Bien qu'il n'existe aucune autre ressource polonaise dont les étudiants puissent se servir, nous avons cherché à créer un dictionnaire qui puisse également servir d'aide à l'apprentissage de la langue et compléter les autres supports pédagogiques utilisés en classe de langue, ainsi qu'aider les étudiants avec leurs devoirs. De plus, nous considérons également le dictionnaire comme une source de connaissances culturelles.

Le site web du projet, en plus d'être une interface de dictionnaire, propose des sections sur la manière d'utiliser le dictionnaire, la langue — une introduction générale à la langue et à sa grammaire, un guide de conversation swahili — une liste de phrases populaires et utiles, et des proverbes swahilis qui présentent plus de 60 différents dictons et proverbes swahilis traduits en polonais.

Les sections suivantes présentent brièvement les principaux concepts du dictionnaire, ainsi que les données et les logiciels utilisés pour le construire.

## 3. L’Helsinki Corpus of Swahili — la source des données du dictionnaire

Le squelette du dictionnaire a été dérivé de l'Helsinki Corpus of Swahili (HCS). Le HCS est le seul corpus important et annoté de Swahili standard disponible pour la communauté linguistique. Bien qu'il ne s'agisse ni d'un corpus représentatif ni d'un corpus équilibré, il semble contenir des données appropriées compte tenu des utilisateurs cibles de notre dictionnaire. Il se compose de plus de 12 millions de mots tirés de nombreux ouvrages littéraires et sources d'informations actuelles, c'est-à-dire des textes qu'un étudiant moyen de swahili rencontre dans son processus d'apprentissage quotidien. Les œuvres littéraires sont lues en classe, tandis que les articles d'actualité écrits en swahili sont les textes les plus populaires et les plus accessibles sur Internet. La taille du corpus peut être estimée comme petite et insuffisante par rapport aux grands corpus disponibles pour de nombreuses langues européennes. Néanmoins, le HCS est l'un des plus grands corpus pour les langues africaines ou autres langues sous-dotées en ressources, et les résultats de Prinsloo (2015) prouvent qu'un corpus même de petite taille devrait fournir suffisamment de données pour compiler un bon dictionnaire pour notre groupe cible.

La couche d'annotation du corpus a été fournie par SALAMA (Swahili Language Manager, cf. Hurskeinen 2008), un environnement pour le traitement informatique de la langue swahilie. SALAMA comprend un analyseur linguistique complet du texte swahili, incluant l'analyse morphologique, la désambiguïsation morphologique et sémantique, l'analyse syntaxique, et un module de traduction bilingue du swahili à l'anglais, permettant de compiler un dictionnaire basé sur un corpus. Le SALAMA Dictionary Compiler (SALAMA-DC), un sous-produit de SALAMA, est un système complet permettant de produire des entrées de dictionnaire à partir de n'importe quelle forme de mot en swahili. Il produit des entrées avec des informations linguistiques appropriées, des entrées à un mot, des entrées à plusieurs mots, divers types de références croisées et une sélection d'exemples d'utilisation en contexte. De plus, les textes d'exemple sont traduits en anglais et attachés à chaque entrée. L'ensemble du processus, du texte brut aux entrées du dictionnaire, se déroule sans modification manuelle entre les deux, ce qui accélère considérablement la compilation du dictionnaire. La sortie est fournie au format texte, le tout sous la forme d'un seul fichier. Le dictionnaire compilé dans un tel processus automatisé nécessite une édition et une correction manuelles; Cependant, le travail nécessaire au cours de cette étape ne représente qu'une fraction du travail effectué dans la compilation manuelle du dictionnaire.

Les données du dictionnaire ont trois types principaux d'informations:

headword including relevant information (within square brackets) [kiasi-N-7/8] {quantity, amount, measure} AR 3384

cross-references (with double square bracket), taz. stands for 'cf.' [kiasi-N-7/8]] {amount} taz. [kadri-N-9/10] [kima-N-7/8] [kiasi-N-7/8]] {quantity} taz. [idadi-N-9/10]

examples in context (with triple square bracket) [kiasi-N-7/8]]] Alifungua bomba, akakinga kiasi [kiasi-N-7/8] na kisha akanywa hali makofi (Opened the pipe, protected the quantity and then drank it is not the slaps)

Puisque les données principales incluses dans le dictionnaire ont été dérivées d'un corpus étiqueté, toutes les entrées étaient accompagnées d'informations linguistiques de base, selon la catégorie du mot, dès le début. Dans ces données primaires, chaque entrée contient des informations POS, et en outre, les noms sont décrits par leur numéro de classe et leur catégorisation d'animacité, tandis que les verbes sont décrits par le type de dérivation et les références à leur base / racine dans le cas des dérivés, ou aux dérivés dans le cas des racines. De plus, toutes les entrées sont accompagnées de leurs équivalents en anglais. L'étape de la traduction en polonais a été encore facilitée par la concaténation automatique 4 du dictionnaire swahili-anglais avec le dictionnaire anglais-polonais de Piotrowski et Saloni (1992).

Outre les informations grammaticales et les gloses en anglais, les données brutes contiennent des informations supplémentaires sur les caractéristiques des verbes, le nombre de fréquences, l'étymologie des emprunts et les références aux synonymes. Voici trois entrées de dictionnaire typiques produites par SALAMA-DC. Une concaténation automatique avec le dictionnaire anglais-polonais a été effectuée, mais aucune autre édition n'a été faite. Dans ce processus de compilation du dictionnaire, toutes les extensions verbales ont reçu le statut d'entrées distinctes, comme dans (2).

p05-01.png

(3) Adjective: [bandia-ADJ] A-UNINFL {artificial (sztuczny), spurious (pozorny, fałszywy), counterfeit} AR 153

p05-02.png

Le statut d'entrées distinctes a également été accordé aux expressions idiomatiques, ou plus généralement aux expressions à plusieurs mots.

(4) [fanya_kazi] V SVO IDIOM-V {work} 2584 [unga_mkono] V SVO IDIOM-V {support, be of the same opinion} 951

[makao_kuu] N 6SG MWE {headquarters} 893 [ona_raha-V] SVO IDIOM-V {rejoice (radować się)} 15 [uchaguzi_kuu] N 11/10 MWE {general elections} 791

Un grand avantage du système SALAMA-DC est la possibilité d'inclure dans le dictionnaire des exemples multi-mots, de les isoler et de produire des traductions appropriées. La plupart des entrées sont accompagnées de plusieurs exemples, et chacun d'eux est traduit en anglais, comme dans l'exemple (5). Les phrases exemples ont été coupées des deux côtés du mot-clé, de préférence aux limites de propositions, mais si ces limites étaient trop éloignées, la phrase a été coupée après un certain nombre de mots. Si le mot d'entrée a plus d'une interprétation (différente catégorie grammaticale ou classe nominale), chaque interprétation a ses propres exemples séparément, comme dans (6). Les traductions ne sont données que pour fournir une indication de la signification, et dans les cas où les traductions doivent être conservées, elles doivent subir une édition approfondie. Étant donné que de longs exemples ont été coupés, la traduction souffre parfois de phrases incomplètes, mais elle met sans aucun doute en lumière le sujet de la phrase. La traduction en anglais est une glose mot à mot du texte swahili.

(5) [piga_chafya-V] SVO IDIOM-V {sneeze} 31 [piga_chafya-V]]] Hata hivyo mwenzake hakuweza kupiga [piga_chafya-V] chafya wala kujitingisha.

(However the countryman did not be able to sneeze nor to encircle self.) [piga_chafya-V]]] Pia kutema ovyo na kupiga [piga_chafya-V] chafya karibu na mtoto ni hatari (Also to cut carelessly and to sneeze near the child is the danger)

(6)

[mpaka-N-3/4] {border, boundary, frontier} 1390

[mpaka-N-3/4]] {border} taz. [pakana-V]

[mpaka-N-3/4]]] Ila bila msaada unaovuka mipaka [mpaka-N-3/4] ya mwanga ungeweza kupotea njia (Except without the assistance whom it crosses the borders of the light it would be able to be lost the way)

[mpaka-PREP] {until, till} 2140

[mpaka-PREP]] {till} taz. [hadi-PREP]

p06-01.png

[mpaka-PREP]] Aliamua kuwa asitelemke Makambako mpaka [mpaka-PREP]

baadaye hivyo alipitiliza moja kwamoja (He decided be should not descend Makambako until afterwards in this way surpassed one kwamoja)

[mpaka-PREP]]] Aliendelea kuzunguka huko jikoni, [mpaka-PREP] na mara akaiangalia saa: (He continued to go around there kitchen in, and immediately looked at it the hour:)

La liste de lemmes-signes utilisée pour construire un dictionnaire comportait plus de 10 mille entrées. La plupart d'entre eux, environ 50 % étaient des noms, plus de 20 % des verbes, 10 % des adjectifs et 6 % des adverbes ainsi que d'autres catégories grammaticales et expressions multi-mots. Cette liste a été comparée au vocabulaire des manuels scolaires comme Colloquial Swahili (McGrath et Marten 2003) et Tusome Kiswahili (Muaka et Muaka 2006). Tout le vocabulaire du premier livre était présent sur la liste et environ 50 entrées ont été identifiées comme manquantes dans l'autre livre. Il s'agissait principalement d'expressions multi-mots, comme kitinda mimba 'dernier enfant né', baba wa kambo 'beau-père', chama cha siasa 'parti politique', mwandishi wa habari 'journaliste', et elles ont été ajoutées au dictionnaire. De plus, les ensembles fermés comme les jours de la semaine, les mois et les pronoms ont été vérifiés et les noms des pays et des continents ont été ajoutés. Le vocabulaire supplémentaire a également été vérifié et complété par les étudiants qui ont travaillé sur des ensembles choisis qu'ils ont trouvés utiles dans leurs études, comme les animaux, les instruments de musique ou les moyens de transport.

La première phase de l'édition du dictionnaire consistait à nettoyer les entrées désordonnées à l'aide d'expressions régulières. Plusieurs entrées ont été fusionnées sans espace entre elles, plusieurs avaient des exemples incorrects attachés, comme le dernier exemple dans (7) — pour toka au lieu de tohara. Certaines entrées ont été identifiées à tort, n'avaient pas d'information POS ou de sens attachés. Mais le travail principal a été consacré à l'identification des traductions erronées de l'anglais vers le polonais. Dans l'exemple (8), akili est bien traduit en anglais par 'intelligence, intellect' mais ensuite en polonais par inteligencja 'intelligence' et wywiad qui signifie en polonais à la fois 'service de renseignement' et 'entretien', mais aucun d'eux n'est une traduction appropriée du mot swahili akili et seule la première traduction en polonais, inteligencja, devrait figurer dans le dictionnaire. Dans (9), l'anglais 'interest' est traduit en polonais par 'interests, hobby' et l'interprétation correcte de 'bank interest' est complètement absente.

(7)

p07-01.png

Les sens déjà identifiés ont fait l’objet de recherches supplémentaires dans le corpus et ont été complétés au besoin. Par exemple, sur la base de plus d'exemples de corpus, ghorofa 'étage' a obtenu un second sens de 'siège, bureau'. De plus, l'appartenance à une classe nominale a été vérifiée et complétée au besoin. Dawa 'médecine' a été initialement décrite comme appartenant à la classe 5/6, mais sur la base d'exemples de corpus, l'appartenance à la classe 9/10 a également été ajoutée.

## 4. FieldWorks Language Explorer

À l'origine, l'un des objectifs du projet était l'encodage du dictionnaire en XML conforme aux directives TEI P5 (TEI Consortium 2015). Les vertus d'un tel choix résident dans son extensibilité, son interchangeabilité, sa maniabilité, sa facilité de maintenance et la possibilité de créer pratiquement n'importe quel type de sortie.

Pour faciliter l'édition, les données ont été converties au format LIFT pour le moment et importées dans FieldWorks Language Explorer (FLEx), logiciel gratuit disponible à partir de SIL 5. FieldWorks Language Explorer se compose d'outils qui aident à gérer les données linguistiques et culturelles. C'est un outil puissant destiné à aider les linguistes de terrain à effectuer de nombreuses tâches courantes de documentation linguistique et d'analyse, entre autres, le processus de développement de dictionnaires. Pour ne citer que quelques-unes de ses fonctionnalités, les données lexicales peuvent être formatées dans FLEx pour un aperçu avant publication, dans la vue de dictionnaire orientée vers l'impression ou électronique, l'ordre et le formatage des champs peuvent être modifiés, et il prend en charge les arrangements des entrées basés sur la racine ou sur le radical. De nouveaux champs personnalisés peuvent être ajoutés, les existants omis, réorganisés, formatés, et des phrases exemples sélectionnées, afin que différentes publications puissent être dérivées d'une seule base de données. Avec la possibilité de désélectionner chaque entrée, sens et phrase d'exemple, nous pouvons par exemple créer n'importe quoi, d'une édition de poche à un dictionnaire complet. Il prend en charge un système étendu de références croisées, des illustrations peuvent être attachées et des données exportées, entre autres, vers XML. Il propose également des descriptions intégrées du lexique basées sur le domaine sémantique, ce qui pourrait être la prochaine étape possible pour le développement du dictionnaire en cours de présentation. Le principal inconvénient du système est l'absence d'un module de publication sur site web. Il s'appuie sur le plug-in Pathway 6 pour créer des documents de dictionnaire dans différents formats, et Webonary 7 pour publier le dictionnaire en ligne. Les données doivent être exportées au format XHTML, puis importées par Webonary qui prend en charge la création du site web du dictionnaire.

## 5. Le concept du nouveau dictionnaire swahili–polonais

Compte tenu de l'orientation linguistique des études africaines, ce dictionnaire généraliste orienté vers l'étudiant contient des informations grammaticales étendues, au-delà de la portée de ce qui est minimalement nécessaire. Il est supposé que même si la fonction principale de ce dictionnaire swahili-polonais est de fournir une aide dans le processus de réception du texte, il peut également fournir des informations grammaticales qui pourraient être utiles dans la production de textes.

Le dictionnaire n'est pas strictement traductionnel mais plutôt de type descriptif-traductionnel. Comme les différences culturelles sont substantielles et les contacts entre les deux cultures faibles, nous avons visé à fournir des entrées liées à la culture avec de larges explications et éventuellement des images à l'avenir. Pour cette raison, la liste des entrées comprend également les noms géographiques.

Le dictionnaire est considéré comme un travail en cours et en surveillant de près les requêtes des utilisateurs, de nouvelles entrées sont constamment ajoutées tandis que les existantes sont mises à jour. Le dictionnaire peut être consulté dans les deux sens, avec près de 6100 entrées en swahili et plus de 7000 entrées dans l'index polonais consultable. Les recherches sont effectuées sur les mots-vedettes et les formes plurielles des mots-vedettes pour les noms swahilis. Si un utilisateur cherche wapishi 'cooks', il sera dirigé vers l'entrée pour mpishi 'cook'.

## 5.1 La macrostructure et le traitement des dérivés

La sélection des entrées pour le dictionnaire swahili–polonais (10 000 entrées au total, publié par incréments) a été faite principalement sur la base d'une liste de fréquence dérivée du corpus, et ensuite élargie avec des mots provenant de divers manuels de swahili et d'autres documents utilisés dans les cours de langue. La liste des entrées du dictionnaire comprend également des noms géographiques et des morphèmes grammaticaux. Comme il n'est pas possible de traduire les morphèmes en polonais, leur fonction en swahili est expliquée.

Tout en travaillant avec une langue bantoue, nous avons dû résoudre des problèmes non rencontrés par les lexicographes travaillant avec les langues européennes. Ces problèmes sont principalement liés à deux aspects : la forme des entrées et la présentation des nombreux dérivés d'une seule racine.

En tant que langue bantoue, le swahili est une langue agglutinante, ce qui signifie que les morphèmes sont juxtaposés pour former des mots. Au sein de la tradition lexicographique swahilie, la stratégie de lemmatisation acceptée consiste à lister les noms dans leurs formes complètes avec les préfixes de classe, tandis que les préfixes des verbes, des numéraux, des pronoms et des adjectifs fléchis sont ignorés et seuls les radicaux sont listés (voir Kiango 2000 pour une discussion approfondie de cette question, et De Schryver et al. 2006 pour une approche novatrice de la lemmatisation des mots orthographiques complets en plus des radicaux). Compte tenu de la culture du dictionnaire de nos étudiants, nous avons décidé de suivre les solutions choisies de la tradition lexicographique, utilisées dans presque tous les dictionnaires swahilis, en ce qui concerne le processus de lemmatisation. Par conséquent, nous ignorons les préfixes et listons les radicaux seuls pour les verbes, les numéraux et les adjectifs fléchis. D'autre part, en réponse aux besoins des apprenants débutants, nous rejetons cette tradition dans certains autres cas et listons les pronoms dans leurs formes complètes (avec les radicaux également inclus comme entrées séparées).

Un autre problème important concernant la macrostructure est lié à la gestion des dérivés, parfois appelé le débat "lumping vs. splitting" (cf. Bański et Wójtowicz 2011). La dérivation en swahili est très robuste et crée généralement des dizaines de lexèmes complexes à partir d'une seule racine puisque les familles de mots dérivationnels bantoues peuvent être extrêmement nombreuses, surtout celles basées sur des racines verbales — par exemple, De Schryver et Prinsloo (2001: 225ff) estiment qu'il y a plus de 140 dérivés réguliers de la racine reka « acheter » en Sepedi.

Pour répondre aux attentes des utilisateurs qui éprouvent des difficultés à faire face aux dictionnaires basés sur les racines des langues bantoues, nous suivons l'approche dite de scission comme méthode par défaut : plutôt que de regrouper tous les lexèmes connexes dans une seule entrée ayant pour vedette la forme racine, nous plaçons les dérivés des verbes dans des entrées séparées, rompant ainsi les connexions sémantiques et lexicales entre les dérivés individuels et leurs bases respectives. Afin de maintenir un système dans lequel les dérivés ont le statut de mots d'entrée, tout en préservant simultanément les relations dérivationnelles et sémantiques entre les formes, le dictionnaire utilise un mécanisme étendu de références inter-entrées. Également dans le processus de mise en œuvre de la structure sous forme de XML, nous avons réalisé que ce que nous devrions faire est de traiter le débat regroupement vs. séparation non pas comme une question profonde concernant la structuration des données, mais plutôt comme une question de surface sur la manière de présenter les données à l'utilisateur. Par conséquent, l'accent est mis sur la présentation et la visualisation des familles dérivationnelles, car cela est considéré comme une caractéristique éducative utile pour le développement des compétences linguistiques de nos étudiants.

Les références croisées traditionnelles, surtout parmi les familles de mots, offrent une vision unilatérale des relations dérivationnelles (dérivé → racine). L'introduction des sous-entrées offre une vue du côté opposé (racine → dérivés). Typiquement, cependant, les familles de mots comportent plus de deux générations de mots, et assez souvent le lien entre les extrémités de la chaîne (racine ↔ dérivé complexe) est soit peu clair pour le locuteur moyen, soit au moins pas aussi important que la relation entre les lexémes immédiatement apparentés. Par conséquent, en complément des références croisées traditionnelles, nous introduisons une visualisation des familles dérivationnelles montrant explicitement comment les lexèmes se rapportent les uns aux autres. Dans l'arbre dérivationnel, les bases dérivationnelles ne pointent que vers le niveau suivant de la hiérarchie dérivationnelle, et les dérivés pointent vers leurs bases dérivationnelles, qui, de manière cruciale, n'ont pas besoin d'être les mêmes que leurs racines. L'utilisateur se voit présenter des informations sur la racine ou ses dérivés verbaux dans l'entrée et l'ensemble de l'arbre de la famille dérivationnelle sous la forme d'un graphe d'informations accompagnant l'entrée.

p10-01.png

Faire prendre conscience aux utilisateurs de la structure de la hiérarchie dans un cas renforce leur connaissance des modèles de dérivation possibles qui peuvent être appliqués de manière productive dans d’autres cas, c’est-à-dire à la création de nouvelles formes ou à l’analyse de mots nouvellement rencontrés, qui n’ont pas besoin d’être présents dans le dictionnaire en raison de leur faible fréquence textuelle.

Pour dépasser le débat sur le regroupement ou le fractionnement et exploiter les possibilités offertes par les nouveaux médias, il est également possible de regrouper ou de fractionner les entrées de dérivés verbaux.

L'utilisateur peut choisir s'il souhaite voir les entrées imbriquées (tous les dérivés présentés sous leurs racines) ou tous les dérivés comme des entrées séparées (aucun autre dérivé n'est alors attaché, mais les informations sur la racine sont toujours fournies).

Quant aux homonymes, ils sont déterminés sur la base de leurs caractéristiques morphologiques, c'est-à-dire en tant que différentes parties du discours.

## 5.2 La microstructure

La structure d'une entrée comprend les éléments suivants : le lemme, la variante/les variantes du lemme ; les informations grammaticales dépendant de la POS et des propriétés de l'élément lexical individuel ; les équivalents, les définitions 8 ; les exemples d'utilisation ; les idiomes dont le lemme fait partie ; les collocations ; les synonymes ; les informations étymologiques.

Chaque entrée du dictionnaire est décrite avec les informations grammaticales de base données dans la plupart des dictionnaires, telles que la partie du discours, le numéro de classe de nom, le type de dérivation verbale et la racine - le cas échéant.

p11-01.png

En outre, le dictionnaire marque également différentes caractéristiques grammaticales que l'étudiant débutant peut trouver utiles, comme la distinction animal / humain pour les noms de classes non humaines qui vise à attirer l'attention de l'utilisateur sur la structure de l'accord. Pour faciliter l'interprétation, les parties suivantes des entrées du dictionnaire sont présentées en utilisant différentes couleurs, par exemple les informations grammaticales sont fournies en bleu et les exemples en vert.

Les principales caractéristiques supplémentaires du dictionnaire orientées vers l'apprenant sont les suivantes:

Préfixes de classe explicitement marqués sur les noms et les pronoms et les formes plurielles complètes des noms:

m|pishi (pl wapishi) n 1/2 cook

animacité des noms des classes non humaines (la distinction animé/humain est introduite)

n|dege (pl ndege) n 9/10 animate bird

irregular verbal forms (imperative or retaining of the augment -ku-):

-ja v ku (imp. njoo) come

la mise en évidence des mots les plus fréquemment utilisés (l'entrée est rouge et marquée d'un point rouge):

Afin de présenter les informations de manière plus explicite, des fenêtres pop-up et des liens sont exploités. Le déplacement d'un curseur sur les nombres dans les entrées de noms fait apparaître une fenêtre contextuelle avec des informations indiquant que ceux-ci représentent l'appartenance à une classe d'un nom donné. En outre, les mêmes nombres sont également liés au tableau d'accords, où des modèles d'accords pour les sujets animés / humains de classes non humaines ont été ajoutés. Les fenêtres contextuelles informent également les utilisateurs sur la relation de l'augment -ku- avec différents temps ou pourquoi certaines entrées sont imprimées en rouge.

p12-01.png

Un système de références croisées est également exploité pour relier des entrées synonymes, comme ndege ↔ eropleni 'avion'. Les sens ultérieurs sont listés en fonction de leur fréquence et les sens spécialisés sont décrits avec des étiquettes de domaine. De vrais exemples extraits du corpus accompagnent de nombreuses entrées, et des phrases utiles et des expressions multi-mots ont également été ajoutées si nécessaire.

## 6. Conclusion

Le nouveau dictionnaire swahili–polonais présenté dans cet article vise à résoudre le problème de la pénurie de matériel d'apprentissage de la langue swahili sur le marché polonais. Créé avec les étudiants du swahili comme principal groupe cible, il fournit une variété de fonctionnalités axées sur l'apprenant qui simplifieront éventuellement la tâche d'acquérir la langue et de comprendre la morphologie bantoue. L’introduction d’arbres dérivationnels hiérarchiques renforce leur connaissance des modèles dérivationnels et fournit une voie d’accès supplémentaire au lexique.

Afin de maintenir le dictionnaire à jour, sa macrostructure a été basée sur les données du corpus d'Helsinki du swahili. La plupart des caractéristiques de ces données ont été conservées dans la version finale du dictionnaire. Dans cet article, les données principales du dictionnaire ont été présentées, tout en discutant des principaux objectifs et hypothèses du dictionnaire déjà abordés.

## Notes de fin

2. http://africanlanguages.com/swahili. Consulté le 06/05/2016.

3. http://kamusi.pl. Consulté le 06/05/2016.

4. Avec l'assistance inestimable du professeur Arvi Hurskainen, auquel je suis très reconnaissant.

5. http://fieldworks.sil.org/. Consulté le 06/05/2016.

6. http://pathway.sil.org/. Consulté le 06/05/2016.

7. http://www.webonary.org/. Consulté le 06/05/2016.

8. Lorsque des explications supplémentaires sont nécessaires, par exemple pour les relations familiales absentes en polonais comme le frère aîné, ou les différents noms pour les sœurs/frères de nos parents.

9. Texte dans l'encadré: 'classe nominale'.

10. Texte dans la boîte : « le verbe conserve le morphème ku dans les formes suivantes ninakuja, nimekuja, nilikuja, nitakuja, ningekuja ».

## Notes

1 Le dictionnaire était disponible à l'adresse http://kamusi.org.

## Références

Abdulla, A., R. Halme, L. Harjula and M. Pesari-Pajunen (Eds.). 2002. Swahili-Suomi-Swahilisanakirja. Helsinki: Suomalaisen Kirjallisuuden Seura.

Bański, P. and B. Wójtowicz. 2011. New XML-encoded Swahili–Polish Dictionary: Micro- and Macrostructure.

Goźdź-Roszkowski, S. (Ed.). 2011. Explorations across Languages and Corpora. PALC 2009: 497-514. Frankfurt a. Main: Peter Lang.

De Schryver, G.-M. and D.J. Prinsloo. 2001. Towards a Sound Lemmatisation Strategy for the Bantu Verb through the Use of Frequency-based Tail Slots — with Special Reference to Cilubà, Sepedi and Kiswahili.

Mdee, J.S. and H.J.M. Mwansoko (Eds.). 2001. Makala ya kongamano la kimataifa Kiswahili 2000: Proceedings: 216-242,372. Dar es Salaam: TUKI, Chuo Kikuu cha Dar es Salaam.

De Schryver, G.-M., D. Joffe, P. Joffe and S. Hillewaert. 2006. Do Dictionary Users Really Look Up Frequent Words? — On the Overestimation of the Value of Corpus-based Lexicography. Lexikos 16: 67–83.

(HCS) Helsinki Corpus of Swahili. 2004. Compilers: Institute for Asian and African Studies (University of Helsinki) and CSC — Scientific Computing Ltd.

Hillewaert, S., P. Joffe and G.-M. de Schryver. 2012. Kamusi ya Kiswahili–Kiingereza Katika Mtandao/ Online Swahili–English Dictionary. Available from: http://africanlanguages.com/swahili [01/09/ 2016].

Hurskainen, A. 2008. SALAMA Dictionary Compiler - A Method for Corpus-Based Dictionary Compilation. Technical Reports in Language Technology, Report No 2, 2008. Available from: http://www.njas.helsinki.fi/salama/salama-dictionary-compiler.pdf [01/09/2016].

Kiango, J.G. 2000. Bantu Lexicography: A Critical Survey of the Principles and Process of Constructing Dictionary Entries. Tokyo: Institute for the Study of Languages and Cultures of Asia and Africa, Tokyo University of Foreign Studies.

Muaka, L. and A. Muaka. 2006. Tusome Kiswahili. Let's Read Swahili: Intermediate Level. Madison Wisconsin: NALRC Press.

McGrath, D. and L. Marten. 2003. Colloquial Swahili: The Complete Course for Beginners. London: Routledge.

Piotrowski, T. and Z. Saloni. 1992. Nowy słownik angielsko–polski polsko–angielski [New English–Polish, Polish–English Dictionary]. Warszawa: Editions Spotkania. Electronic version available from: http://clip.ipipan.waw.pl/Nowy_slownik_angielsko-polski [01.09.2016].

Prinsloo, D.J. 2015. Corpus-based Lexicography for Lesser-resourced Languages — Maximizing the Limited Corpus. Lexikos 25: 285–300.

Stopa, R. and B. Garlicki. 1966. Mały słownik suahilijsko–polski i polsko–suahilijski [A small Swahili–Polish and Polish–Swahili Dictionary]. Warszawa: Wiedza Powszechna.

TEI Consortium (Eds.). 2015. TEI P5: Guidelines for Electronic Text Encoding and Interchange. [2.9.1] Available from: http://www.tei-c.org/Guidelines/P5/ [10/11/2015].

Wójtowicz, B. 2013. Słownik suahili–polski. [Swahili–Polish Dictionary]. Warszawa: Elipsa.
