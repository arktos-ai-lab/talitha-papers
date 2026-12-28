> Machine translation (fr) of "Direct User Guidance in e-Dictionaries for Text Production and Text Reception — The Verbal Relative in Sepedi as a Case Study" by D.J. Prinsloo, Theo J.D. Bothma, Ulrich Heid, Daniel J. Prinsloo, https://lexikos.journals.ac.za/pub/article/view/1408, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Guidage direct de l'utilisateur dans les e-dictionnaires pour la production et la réception de textes — Le relatif verbal en Sepedi comme étude de cas

D.J. Prinsloo, Theo J.D. Bothma, Ulrich Heid, Daniel J. Prinsloo

**Affiliations**  
D.J. Prinsloo, Department of African Languages, University of Pretoria,  
Pretoria, South Africa ()  
Theo J.D. Bothma, Department of Information Science,  
University of Pretoria, South Africa ()  
Ulrich Heid, Department of Information Science and Natural Language  
Processing, Hildesheim University, Hildesheim, Germany and Department of  
African Languages, University of Pretoria ()  
and  
Daniel J. Prinsloo, Entelect, Melrose Arch, Johannesburg, South Africa  
and Department of African Languages, University of Pretoria,  
Pretoria, South Africa ()

## Résumé

Cet article présente un prototype d'assistant d'écriture (et d'apprentissage) pour les clauses relatives verbales de la langue africaine Sepedi, accessible à partir d'un dictionnaire ou d'un traitement de texte. Il s'agit d'un exemple de la manière dont un outil de support utilisateur pour des structures grammaticales compliquées dans une langue peu dotée en ressources peut être compilé. Nous décrivons un outil dynamique léger visant à combiner les connaissances de l'utilisateur avec le soutien à la production de texte, c'est-à-dire la production de texte interactif impliquant l'utilisateur du relatif verbal compliqué en Sepedi. Dans cet article, l'accent est mis sur l'accès dans une situation d'utilisation du dictionnaire. Bien que l'outil soit destiné à être un assistant d'écriture pour soutenir les utilisateurs dans la production de texte, il répond également aux besoins de réception de texte et cognitifs, mais son objectif est de résoudre les problèmes de production de texte liés à l'interaction entre les items lexicaux et les structures grammaticales complexes dans les langues africaines (Bantou) et pour l'apprentissage par les utilisateurs et/ou l'entraînement des utilisateurs dans cette interaction.

## Mots-clés

OUTILS D'ÉCRITURE, GUIDAGE DE L'UTILISATEUR, ASSISTANCE À L'UTILISATEUR, PRODUCTION DE TEXTE, DICTIONNAIRES ÉLECTRONIQUES, LANGUES AFRICAINES, SEPEDI, STRUCTURE GRAMMATICALE COMPLEXE

## TURES, RELATIVE CONSTRUCTION

Opsomming: Direkte gebruiksleiding in e-woordeboeke vir teksproduksie en teksresepsie — die werkwoordrelatief in Sepedi as gevallestudie. Hierdie artikel stel 'n prototipe van 'n skryf- en (leer)hulpmiddel bekend vir werkwoordrelatiewe konstruksies in die Afrikataal Sepedi, wat vanuit 'n woordeboek of 'n woordverwerker toeganklik is. Dit dien as voorbeeld van hoe 'n gebruikershulpmiddel vir ingewikkelde grammatikale strukture in 'n hulpbronbeperkte taal saamgestel kan word. Ons beskryf 'n dinamiese liggewig hulpmiddel wat gemik is op die kombinering van gebruikerskennis met teksproduksie-ondersteuning, dit wil sê, gebruikersbetrokkenheid by interaktiewe teksproduksie van die ingewikkelde werkwoordrelatiewe in Sepedi. In hierdie artikel is die fokus op toegang tydens 'n woordeboekgebruiksituasie. Hoewel die werktuig bedoel is as 'n skryfhulpmiddel om gebruikers in die produksie van teks te ondersteun, voldoen dit ook aan teksresepsie- en kognitiewe behoeftes. Die fokus is egter op die oplossing van teksproduksiekwessies wat verband hou met die interaksie tussen leksikale items en komplekse grammatikale strukture in die Afrikatale asook op die aanleer van taal deur gebruikers en/of die opleiding van gebruikers in hierdie interaksie.

Sleutelwoorde: SKRYFHULPMIDDELS, GEBRUIKERSLEIDING, GEBRUIKERSONDERSTEUNING, TEKSPRODUKSIE, E-WOORDEBOEKE, AFRIKATALE, SEPEDI, KOMPLEKSE GRAMMATIKALE STRUKTURE, RELATIEFKONSTRUKSIE

## 1. Introduction

Au cours des dix dernières années, plusieurs outils d'aide à la rédaction ont été développés (voir ci-dessous pour un aperçu). Leur objectif est de soutenir les utilisateurs qui doivent produire des textes (par exemple, dans une langue qui n'est pas leur L1). Ce soutien peut être obtenu dans une situation d'utilisation d'un dictionnaire ou à partir d'un traitement de texte. L'accent de cet article porte sur le guidage dans la production de textes lors de l'utilisation d'un e-dictionnaire pour la production de textes avec des relatifs verbaux en Sepedi. Un tel support utilisateur peut être obtenu soit en vérifiant des mots, des phrases ou des paragraphes produits par l'utilisateur, soit en le guidant vers des solutions adéquates. La plupart de ces outils se concentrent sur le choix lexical (par exemple, dans les collocations). Pour les langues avec des structures morphosyntaxiques compliquées, de tels outils devraient couvrir non seulement le choix lexical, mais aussi l'interaction entre le lexique et la grammaire. Les langues africaines (bantoues) d'Afrique du Sud constituent un exemple typique de telles langues, et nous utiliserons le Sepedi comme cas d'étude dans le présent article.

Nous présenterons le prototype de Sepedihelper, un outil qui peut aider les utilisateurs du dictionnaire dans la construction de constructions relatives verbales Sepedi, qui sont un exemple typique de la complexité qui découle de l'interaction entre le choix lexical et le système grammatical de la langue. Le prototype est présenté dans une version autonome, mais l'objectif est de l'intégrer dans un dictionnaire électronique interactif, par exemple un dictionnaire de traduction anglais–sepédi.

Dans le reste de cette introduction, nous rappelons les grandes lignes de l’état de l’art en matière d’aides à l’écriture ; dans la section 2, nous présentons le concept de guidage direct de l’utilisateur qui sous-tend le Sepedihelper. Les sections 3 et 4 sont consacrées aux propriétés morphosyntaxiques de la construction relative et montrent la complexité impliquée dans l'interaction entre le choix lexical et la construction de constructions grammaticales correctes. Dans les sections 5 et 6, nous présentons les principes sous-jacents au soutien à l'écriture pour les relatives en Sepedi, ainsi que les propriétés de la mise en œuvre effective de l'outil. Une visite "guidée" du point de vue de l'utilisateur du dictionnaire suit dans la section 7 et nous concluons dans les sections 8 et 9 avec des remarques sur les premières expériences avec les utilisateurs du dictionnaire, ainsi que des plans pour les travaux futurs. Bien que nous illustrions les principes de l'orientation directe pour les utilisateurs de dictionnaires sur la construction relative du sepedi, nous sommes convaincus que davantage de constructions des langues africaines (bantoues), ainsi que, plus généralement, toute sorte d'interaction entre le choix lexical et les contraintes grammaticales (ou morphosyntaxiques) d'une langue donnée, pourraient être traitées de la même manière.

Les outils d'écriture ont un grand potentiel pour le support des utilisateurs dans un dictionnaire électronique, en particulier pour la production de texte, mais aussi pour la réception de texte de structures grammaticales compliquées dans n'importe quelle langue. De tels outils devraient être conçus pour prendre en compte l'expertise de l'utilisateur du dictionnaire en termes de niveau ou de stratégie de guidage fourni.

En ce qui concerne la production de texte, cet article illustre le fonctionnement d'un Builder pour aider les utilisateurs à rédiger des relatives en Sepedi (voir Section 3). De la même façon, l’outil devrait être capable de traduire une phrase relative en Sepedi en anglais. La nature du support devrait également être liée au niveau de connaissance de l'utilisateur du système grammatical de la L2 et devrait donc prendre en considération différents types d'utilisateurs, en fonction de leur connaissance de la L2 et de leurs besoins d'information (cf. Tarp (2008)), qui peut se résumer comme suit:

Un utilisateur ayant une connaissance très limitée de la langue ou un utilisateur occasionnel, par exemple, peut préférer une option de traduction automatique dans le dictionnaire, avec des liens vers les règles de grammaire qui peuvent être consultées à la demande. Cf. Bosch et Faaß (2014) comme exemple de guidage direct de l'utilisateur vers la bonne réponse dans la compilation de constructions possessives en zoulou plus la technologie de traduction automatique basée sur des règles. Les constructions possessives en zoulou peuvent être considérées comme compliquées, nécessitant des connaissances substantielles du système de classes nominales, des accords possessifs, des exceptions aux règles de formation, etc. que de nombreux utilisateurs inexpérimentés peuvent ne pas avoir au moment de la consultation de l'outil.

D'autre part, un utilisateur qui a une bonne connaissance de la langue peut avoir besoin d'un type de support différent, par exemple par le biais d'arbres de décision, c'est-à-dire d'une série de choix de base faits par l'utilisateur. Des exemples ont été discutés pour les copulatifs, la terminologie de parenté, les termes de couleur, etc. Cf. Bothma et al. (2013), Prinsloo et Bosch (2012), Prinsloo et al. (2011), Taljard et Prinsloo (2013).

Dans certains cas, un utilisateur pourrait bénéficier davantage d'une vue d'ensemble grâce à des chemins d'orientation bien structurés tels que des tableaux et des diagrammes sur, par exemple, les relations de parenté, les modes grammaticaux et les significations, etc. Cf. Prinsloo et al. (2012).

De telles technologies, intégrées dans le dictionnaire, peuvent permettre à l'utilisateur de trouver les informations correctes à un niveau de détail et de complexité adéquat pour résoudre son besoin d'information, individualisant ainsi les données présentées à l'utilisateur en fonction de son besoin d'information. Cf. Bothma (2011), Fuertes-Olivera et Tarp (2014), Tarp (2008, 2011, 2012), Verlinde (2011).

L'objectif de tels outils est de guider les utilisateurs vers les informations qu'ils recherchent, c'est-à-dire sans avoir à étudier d'abord des structures grammaticales compliquées afin de trouver les informations requises. Nous utilisons le terme « (technologies de) soutien à l'utilisateur » comme terme générique pour toutes ces technologies. À ce jour, nous n'avons décrit que les trois technologies énumérées ci-dessus. D'autres technologies et conceptions de ce type existent, par exemple, Interactive Language Toolbox (https://ilt.kuleuven.be/inlato/), des assistants d'écriture et de correction automatique des erreurs lexicales : combinatoires de mots (Wanner et al. 2013), un assistant d'écriture de collocations pour les apprenants de l'espagnol (Alonso Ramos et al. 2014), des leximats multifonctionnels orientés tâche et problème, pilotés par l'utilisateur (Verlinde et al. 2010), des instruments lexicographiques en ligne basés sur des données pour l'apprentissage des langues étrangères (Buyse et Verlinde 2013), les travaux de Bertels et Verlinde sur la lexicographie et l'analyse de corpus (Bertels et Verlinde 2011), etc. Toutes ces techniques peuvent être intégrées dans un dictionnaire électronique et sont destinées à fournir des informations à la demande, c'est-à-dire que l'utilisateur a la possibilité de consulter l'outil si l'article du dictionnaire "standard" ne fournit pas suffisamment de données pour résoudre le besoin d'informations spécifiques de l'utilisateur. Il serait également possible d'intégrer de tels outils dans un traitement de texte, ou de permettre à l'utilisateur de consulter de tels outils en tant qu'outils autonomes; cela, cependant, n'est pas l'objet de cet article et ne sera pas abordé plus avant. Le focus est donc sur un outil intégré dans un dictionnaire électronique ; l'accès dans ce cas se fait à partir du dictionnaire électronique. L'utilisateur consulte donc le dictionnaire, dans le cas présent sur la traduction du mot anglais "who" en Sepedi (c'est-à-dire un besoin d'information de traduction/production de texte), et en constatant qu'il a besoin de plus d'aide que celle disponible dans l'article de dictionnaire "standard", accède à la demande au Sepedihelper.

## 2. Le guidage direct de l'utilisateur comme technique de soutien

Le guidage direct de l'utilisateur en tant que technique supplémentaire dans le dictionnaire électronique pour fournir un soutien à l'utilisateur concernant les structures grammaticales complexes n'est pas une solution pour tout le soutien à l'utilisateur. Nous le considérons comme une technologie complémentaire qui peut être utilisée en conjonction avec d'autres technologies de soutien à l'utilisateur pour des constructions grammaticales spécifiques, et de la même manière que celles-ci, elle ne devrait être disponible pour l'utilisateur que sur demande, en fonction du niveau de connaissance de la langue de l'utilisateur, de la nature du besoin d'information et du choix de l'utilisateur en matière d'outil de soutien. Dans Prinsloo et al. (2014), nous avons présenté une étude de conception pour montrer que le soutien à l'utilisateur par le biais du guidage direct de l'utilisateur peut fournir des solutions dans le cas de relations concordiales complexes entre les noms et les pronoms. En ce qui concerne la théorie des fonctions de lexicographie (Tarp (2008), Bothma et Tarp (2012), Fuertes-Olivera et Tarp (2014)), la conception prévoit la production de texte, la réception de texte et les besoins d'information cognitive. Dans cet article, nous rendons compte des travaux supplémentaires qui ont été réalisés à cet égard, à savoir le développement d'un prototype à petite échelle pour démontrer la faisabilité d'un tel outil. Nous le décrivons du point de vue de l'utilisateur final, c'est-à-dire comment (il/elle) pourrait s'y prendre pour résoudre son besoin d'information en utilisant l'outil prototype. Nous décrivons également brièvement les technologies que nous avons utilisées pour développer l'outil prototype et rapportons certaines observations provenant d'études d'utilisateurs.

Comme il ressort clairement de la discussion ci-dessus et de Prinsloo et al. (2011, 2012), de telles techniques sont mises à disposition « à la demande », c'est-à-dire que les utilisateurs ne sont pas obligés de les utiliser s'ils estiment que leurs besoins en information ont été résolus par l'article du dictionnaire « standard ». Dans chaque cas, l'utilisation d'une telle technique est donc un choix conscient de l'utilisateur pour trouver plus d'informations ou des informations plus faciles à utiliser, à digérer ou à appliquer que les informations disponibles dans le dictionnaire, le texte extérieur du dictionnaire ou d'autres outils de référence tels que les livres de grammaire que l'utilisateur peut avoir à sa disposition.

L'importance de la perspective de l'utilisateur en tant que principale orientation dans la compilation des dictionnaires modernes a été soulignée dans de nombreuses publications, par exemple Gouws et Prinsloo (2005), Tarp (2008, 2011, 2012), Fuertes-Olivera et Tarp (2014). Le concept de soutien à l'utilisateur place appropriément l'utilisateur au centre de l'attention. Comparer l'idée d'individualisation de Tarp (2012 : 253) lorsqu'il fait référence à "une satisfaction plus rapide, plus précise et personnalisée des besoins correspondants de l'utilisateur". En outre, notre approche du soutien aux utilisateurs ne place pas nécessairement l'utilisateur dans une catégorie spécifique (par exemple, en tant qu'apprenant de la langue): elle n'est pas basée sur un profil et ne suppose pas que l'utilisateur sera intéressé à étudier un paradigme grammatical complet avant de pouvoir produire (ou comprendre) des textes. Nous nous adressons donc également à l'utilisateur occasionnel, qui n'est pas intéressé ou en mesure de consacrer du temps à l'apprentissage approfondi d'une langue étrangère, mais qui compte sur l'accès aux informations appropriées du dictionnaire électronique et des outils supplémentaires à la demande.

## 3. Les distinctions grammaticales en tant que problème pour les lexicographes de langue africaine

Construire des expressions et des phrases dans les langues africaines est un processus compliqué résultant de la classification des noms en différentes classes de noms. La production de texte, que ce soit par la consultation de dictionnaire ou la rédaction créative, nécessite une quantité substantielle de connaissances grammaticales. Traditionnellement, l'utilisateur devait s'appuyer sur des dictionnaires papier et des livres de grammaire. La plupart des dictionnaires imprimés pour les langues africaines ne sont pas utiles pour la production de textes et les problèmes grammaticaux compliqués sont traités dans de nombreuses pages de petits caractères dans les livres de grammaire que l'utilisateur doit étudier comme préalable à la production de textes.

## 3.1 La notion de distinctions grammaticales

Une propriété grammaticale donnée peut s'exprimer sous de nombreuses formes différentes. Par exemple, il existe différents équivalents pour un pronom tel que he, déterminés par la classe grammaticale du nom. Les noms dans les langues africaines (bantoues) sont subdivisés en différentes classes nominales, comme l'illustre le Tableau 1. Ces classes ont leurs propres ensembles d'accords sujets et d'accords objets, ainsi que différents ensembles de pronoms tels que démonstratifs, possessifs, emphatiques et quantitatifs. Cela signifie que par exemple en Sepedi, un pronom personnel anglais tel que he peut être exprimé par jusqu'à dix différents accords sujets, une forme comme him par dix accords objets et plus de 20 formes pronominales. Considérez le Tableau 1 qui distingue 15 différentes classes nominales, chacune ayant leurs propres accords sujets (Sc.); accords objets (Oc.); démonstratifs (Dem.); accords possessifs (Poss.); pronoms emphatiques (Ep.) et pronoms quantitatifs (Qp.).

p06-01.png

p07-01.png

Tableau 1 : Le système de classes nominales du Sepedi avec quelques ensembles d'accords et de pronoms

Dans le tableau 1, l'équivalent en Sepedi du démonstratif 'this' varie en fonction de la classe du nom, par exemple,

(1) classe 1: monna yo 'this man', mais

p07-02.png

De même, l'équivalent Sepedi du possessif 'of' diffère pour chaque classe, par exemple,

p07-03.png

Accords et pronoms représentant les sujets et les objets varient également selon la classe nominale, par exemple :

tšohle (e.g. dikgomo class 10)

p07-04.png

Dans 3a, o est un accord de sujet et e est un accord d'objet. Dans 3b yona est un pronom emphatique et dans 3c tšohle est un pronom quantitatif.

## 3.2 Les distinctions grammaticales dans le contexte de la phrase

Si le tableau 1 est interprété d'un point de vue basé sur la traduction (par ex. EN → Sepedi), le paradigme des distinctions grammaticales est unidimensionnel, dans le sens où il est toujours donné pour un seul élément de la langue source qui se divise en un seul ensemble d'équivalents. Plus d'une instance de distinction grammaticale peut, cependant, apparaître conjointement dans une seule construction ou phrase ; ainsi, plusieurs points de choix issus des paradigmes grammaticaux du Tableau 1 peuvent apparaître (conjointement) dans une même phrase, et ci-dessous nous illustrerons des cas comportant une, deux et trois occurrences. Dans (4), l'utilisateur doit déterminer l'accord sujet correct parmi le paradigme o/a/le/se/e pour compléter la phrase.

Exemple 1: he/they, comme sujet d'une phrase (accords de sujet):

(4)

a. O/a/le/se/e thušitše mosadi He helped the woman

b. ba/e/a/di ja bogobe They eat porridge

Dans (5) la même situation prévaut pour la sélection du pronom quantitatif approprié (utilisé comme objet du verbe).

Exemple 2 : comment exprimer « all » (pronoms quantitatifs) :

(5) Go bolaya bohle/yohle/ohle/tšohle To kill all

Dans (4) et (5) respectivement l'utilisateur doit traiter avec un seul paradigme pour compléter la phrase. Plus complexes sont les situations où il/elle doit négocier deux paradigmes, comme dans (6), voire davantage de paradigmes de ce type dans une seule phrase, cf. (7).

Dans (6), l'utilisateur doit trouver l'accord sujet correct et les accords objets applicables à partir des deux paradigmes o/a/le/se/e et ba/e/a/di pour compléter la phrase : he en tant que sujet et them en tant qu'objet :

p08-01.png

La construction implique des sujets et des objets variés. Le sujet et l'objet n'appartiennent dans la plupart des cas pas à la même classe que dans (6) si o (classe 1) doit représenter le sujet he et ba (classe 2) l'objet them.

Dans (7), le démonstratif correct, l'accord sujet et l'accord objet doivent être sélectionnés parmi les trois paradigmes yo/wo/le/se/ye (démonstratifs), o/a/le/se/e (accords sujets) et ba/e/a/di (accords objets) pour compléter la phrase ; et implique à nouveau des sujets et des objets variables en termes de démonstratif correct, d'accord sujet et d'accord objet :

p08-02.png

(7) est un exemple d'une construction relative qui peut être considérée comme l'une des structures compliquées pour la production de texte, en particulier pour les utilisateurs inexpérimentés. Il sera d'abord décrit plus en détail, puis suivi d'une présentation du premier prototype de constructeur de relatives pour le Sepedi. La structure standard de la relative est nom + démonstratif + accord de sujet + radical du verbe avec le suffixe relatif -go, comme décrit ci-dessous.

## 4. La construction relative en Sepedi

Le relatif est décrit en détail dans les grammaires traditionnelles du Sepedi telles que Van Wyk et al. (1992), Lombard et al. (1985), Ziervogel (1969) et Poulos et Louwrens (1994). Ils s'accordent en principe sur le fait que le relatif modifie un nom ou un pronom et que l'on distingue deux types principaux, à savoir les relatifs directs et indirects. Les relatifs directs et indirects consistent typiquement en des noms, des démonstratifs, des accords sujets, des accords objets, des radicaux verbaux, des suffixes relatifs et des pronoms. Pour que l'utilisateur puisse produire une phrase avec "who", la connaissance d'au moins 10 pages en petits caractères dans Poulos et Louwrens (1994) est requise, et l'option d'utiliser Google Translate ou Microsoft/Bing Translator pour une traduction n'existe pas.

(8) Direct relative

a.

Monna yo a sepelago.

'The man who is walking.'

b.

Monna yo a rekago puku.

'The man who buys/is buying the book.'

c.

Monna yo a rekelago bana puku.

'L'homme qui achète un livre pour les enfants.'

Dans (8a) le relatif est constitué d'un nom de classe 1 (monna), d'un démonstratif de classe 1 (yo), d'un accord sujet a, d'un radical verbal intransitif -sepela et d'un suffixe -go indiquant le mode relatif sur la forme verbale. Dans (8b), la racine verbale -reka est transitive et est suivie d'un objet direct puku. En (8c), le verbe est double transitif, indiqué par le suffixe -el, et suivi d'un objet indirect bana et d'un objet direct puku. Les objets peuvent être pronominalisés au moyen d'accords d'objet ou de pronoms.

Ainsi, par exemple, les objets dans (8c) peuvent être pronominalisés comme dans (9).

(9) Direct relative with a pronominalized object

a.

Monna yo a ba rekelago puku.

'The man who buys them a book.'

b.

Monna yo a rekelago bona puku.

'The man who buys them a book.'

c.

Monna yo a e rekelago bana.

'The man who buys it for the children.'

d.

Monna yo a rekelago bana yona.

'The man who buys it for the children.'

Dans (9a) et (9b), bana est pronominalisé par son accord objet ba et son pronom emphatique bona respectivement. De même, dans (9c) et (9d), puku est pronominalisé par son accord objet e et son pronom emphatique yona respectivement. Toutes ces constructions peuvent se produire au présent, au futur et au passé, à la forme affirmative ou négative. Considérez, par exemple, (8a) aux trois temps présent, futur et passé à la forme affirmative et négative dans le Tableau 2 :

p10-01.png

Tableau 2 : Temps présent, passé et futur, affirmatif et négatif

Toutes les constructions dans (8), (9) et le Tableau 2 s'appliquent également au relatif indirect qui diffère du relatif direct par l'utilisation d'un nominal supplémentaire avant le verbe comme dans (10) :

(10) Object concord as pronominalized object

Monna yo mosadi a mo rekelago puku.

'L'homme pour lequel la femme achète un livre.'

Dans ce cas, le démonstratif appartient à monna mais l'accord du sujet à mosadi. Une discussion détaillée du relatif indirect est donnée dans les livres de grammaire traditionnels cités ci-dessus.

Plusieurs centaines, voire milliers de constructions relatives possibles pourraient être formées pour les relatives par la combinaison et la permutation des possibilités suivantes :

direct/indirect relative

Présent/futur/passé

positif/négatif

intransitif/transitif/double transitif

accord de l'objet/pronom objet

18 classes de noms, etc.

Les 18 types les plus typiques pour le relatif direct sont les suivants :

1. Relatif direct intransitif positif

2. Relatif direct intransitif négatif

3. Relatif direct transitif positif avec nom d’objet

4. Relatif direct transitif négatif avec nom objet

5. Relatif direct transitif positif avec nom objet pronominalisé par un accord

6. Relatif direct transitif négatif avec nom objet pronominalisé par un accord

7. Relatif direct transitif positif avec nom objet pronominalisé par un pronom

8. Relatif direct transitif négatif avec le nom de l'objet pronominalisé par un pronom

9. Relatif direct double transitif positif avec des noms d’objets indirects et directs

10. Relatif direct doublement transitif négatif avec des noms d'objet indirect et direct

11. Relatif direct double transitif positif avec objet indirect pronominalisé avec un accord et objet direct

12. Relatif direct doublement transitif négatif avec objet indirect pronominalisé avec un accord et objet direct

13. Relatif direct double transitif positif avec objet indirect pronominalisé avec un pronom et un objet direct

14. Relatif direct doublement transitif négatif avec objet indirect pronominalisé par un pronom et objet direct

15. Relatif direct doublement transitif positif avec objet indirect et objet direct pronominalisés par un accord

16. Relatif direct doublement transitif négatif avec objet indirect et objet direct pronominalisés par un accord

17. Relatif direct double transitif positif avec complément d’objet indirect et complément d’objet direct pronominalisé avec un pronom

18. Relatif direct doublement transitif négatif avec objet indirect et objet direct pronominalisés par un pronom

Considérons, par exemple, la quantité de connaissances présupposées de l'utilisateur du dictionnaire s'il/elle veut produire une phrase anglaise assez simple à transitivité unique telle que "the man who buys her a book" en Sepedi. Il ou elle doit savoir

(a) le mot Sepedi pour homme, c'est-à-dire, monna,

(b) à laquelle des 15 classes de noms possibles il appartient, c'est-à-dire la classe 1, afin de

(c) sélectionner le bon démonstratif parmi 15 possibilités, c'est-à-dire la classe 1 yo,

(d) l'accord sujet pour la classe 1,

(e) qu'un accord relatif irrégulier est utilisé pour cette classe nominale, c'est-à-dire a et non o,

(f) le mot Sepedi pour acheter, c'est-à-dire, reka,

(g) le mot Sepedi pour livre, c'est-à-dire, puku,

(h) le mot Sepedi auquel « her » renvoie, par exemple mosadi « femme », mosetsana « fille », etc.,

(i) à laquelle des classes nominales l'objet appartient afin de sélectionner l'accord correct de l'objet parmi 15 possibilités, c'est-à-dire mo,

(j) quel est le suffixe relatif, c'est-à-dire go

(k) que l'accord objet est utilisé préverbalement.

afin de construire monna yo a mo rekelago puku.

## 5. Guidage direct pour les constructions relatives

En principe, en ce qui concerne le relatif, l'orientation peut être donnée au moyen de trois types d'accès possibles en fonction du besoin de l'utilisateur en termes de production de textes et de sa connaissance de la langue.

L'utilisateur à la volée bénéficiera le plus d'une assistance ressemblant à une traduction automatique à des fins de production et de réception de texte. La situation typique pourrait être celle où l'utilisateur veut simplement savoir comment dire une phrase anglaise telle que the man who bought the car en Sepedi ou comment traduire la phrase Sepedi équivalente monna yo a rekilego mmotoro en anglais. Comme l'ont remarqué Prinsloo et al. (2014: 820), ils ont simplement besoin d'une solution sur place et pourraient même ne pas être intéressés à apprendre le Sepedi ou l'anglais.

Cet article se concentre sur l'utilisateur ayant une connaissance limitée du Sepedi qui a besoin d'aide — dans une plus ou moins grande mesure — pour créer des phrases relatives en Sepedi. L'utilisateur pourrait même être quelqu'un comme un locuteur de seconde ou de troisième langue du Sepedi qui est assez compétent dans la langue mais qui a besoin d'une confirmation quant à la justesse des phrases produites, par exemple dans le cas de constructions relatives avec des noms et des verbes irréguliers. Le constructeur de relatives, accessible via l'entrée pour « who » dans le dictionnaire électronique, tente de répondre à ces différents niveaux de compétence de manière naturelle en offrant à l'utilisateur la possibilité de prendre des raccourcis, par exemple si celui-ci connaît les mots en Sepedi, ou de suivre un itinéraire plus long vers les mots en Sepedi par le biais d'une recherche dans le dictionnaire. Aucune tentative n'a été faite pour prendre en compte les niveaux de compétence formels des utilisateurs, par exemple en demandant aux utilisateurs d'indiquer leur niveau d'expertise (par exemple Bothma 2011 et De Schryver 2003).

Dans la construction de la phrase relative, le système effectue les étapes suivantes pour la phrase "the children who love the food" :

(i) children : l'outil fournit l'équivalent correct à partir du dictionnaire électronique, c'est-à-dire bana étiqueté pour catégorie grammaticale comme N02 (nom de classe 2, cf. Tableau 1) ;

(ii) who : en respectant la contrainte d'accord issue de la règle de formation de phrase (nom + démonstratif + accord sujet + verbe + suffixe relatif (-go), cf. (7) et (8)), l'outil extrait le démonstratif de la classe 2 de la liste fermée des démonstratifs, à savoir ba ;

(iii) (accord du sujet) : L'insertion de SC est codée dans la règle pour les relatives : elle nécessite, en plus du démonstratif dans (ii), l'accord du sujet pour le nom dans (i). Comme dans (ii), l'outil propose ba, c'est-à-dire l'accord du sujet pour la classe 2.

(iv) food : l'outil fournit l'équivalent correct à partir du dictionnaire, c'est-à-dire dijo étiqueté pour catégorie grammaticale comme N08 (nom de classe 8, cf. Tableau 1) ;

(v) love: comme pour (i), le système sélectionne l'équivalent Sepedi correct : rata, plus l'ajout du suffixe relatif. L'ajout de -go est intégré dans la règle de construction relative.

Result: Bana ba ba ratago dijo.

Les enfants qui aiment la nourriture.

Les processus (i) à (v) sont les mêmes pour le soutien à la production automatique de texte. L'utilisateur saisit la phrase anglaise entière, par exemple "the man who bought the car", et le système applique (i) à (v) pour construire la phrase en Sepedi "monna yo a rekilego mmotoro". Il est également possible de saisir la phrase complète en Sepedi, auquel cas le processus est inversé pour produire la traduction anglaise « the man who bought the car ».

Dans ces cas spécifiques, aucune connaissance de l'utilisateur (ni connaissance lexicale ni grammaticale) n'est requise, et le processus est entièrement automatisé. Cependant, l'outil peut également être utilisé de manière interactive, ce qui nécessite que l'utilisateur fasse des choix spécifiques dans la construction du relatif, comme discuté dans la section 7 ci-dessous.

## 6. Une implémentation logicielle : technologie sous-jacente et composants essentiels du constructeur de relatives

Les composants grammaticaux essentiels sont un dictionnaire anglais/sepedi lisible par machine avec le balisage des parties du discours. La syntaxe et les composants de la construction relative sont codés en dur. Le prototype fonctionnel a été développé en utilisant AngularJS et Bootstrap sur le front-end. Le back-end a été développé en PHP qui utilise une base de données SqlLite. Le prototype actuel est hébergé à www.sepedihelper.co.za. L'application est écrite en utilisant les meilleures pratiques pour différencier clairement entre la logique/contenu et l'interface/affichage, ainsi qu'entre l'entrée et la sortie, pour permettre une flexibilité maximale. Ces caractéristiques permettent une amélioration, une maintenance et une extension plus faciles de l'application. En raison de la différenciation entre front-end et back-end, les deux peuvent être remplacés par d'autres technologies, si nécessaire. L'intégration de cette application avec Microsoft Word ou avec les alternatives open source comme Libre-Office et Open-Office nécessitera une réécriture du logiciel pour chacun. L'intégration avec les dictionnaires électroniques, d'autre part, devrait être moins complexe. L'outil d'écriture nécessiterait des améliorations et un réusinage minimaux pour permettre son utilisation en tant que composant à l'intérieur des dictionnaires électroniques.

Pour le prototype, un sous-ensemble limité des données d'un dictionnaire électronique existant a été utilisé, en copiant uniquement les champs de données pertinents du dictionnaire électronique vers une nouvelle base de données de dictionnaire électronique. Nous prévoyons donc qu'une nouvelle base de données du dictionnaire électronique ne sera pas nécessaire pour une mise en œuvre complète de cet outil - l'outil aura simplement accès à la base de données du dictionnaire. Dans une version complète, un dictionnaire électronique bilingue Sepedi/Anglais standard sera utilisé. La base de données des dictionnaires électroniques de ce dictionnaire standard devra toutefois être modifiée pour tenir compte des champs requis par l'outil proposé.

La forme principale de données d'entrée requise est des listes de mots étiquetées. Les listes de mots nominales nécessitent le nom lui-même, un paradigme d'équivalents de traduction ainsi qu'une indication de classe nominale, par exemple « badiredi (employees, workers), N02 » est une entrée de base de données complète représentée dans la base de données dans trois champs. Les verbes nécessitent plus d'informations, par exemple, le verbe lui-même, ses équivalents de traduction, le temps, la transitivité et enfin, si le temps est le passé, l'entrée du verbe indiquant la forme du verbe au présent. Ce dernier est requis lors de la conversion vers et depuis certaines règles et du présent au passé. Ainsi, par exemple, l'entrée de la base de données pour le verbe au présent, reka, est la suivante : « reka (buy, buying, buys), present, transitive ». L'entrée au temps passé pour reka, c'est-à-dire acheté, serait indiquée dans la base de données comme « rekile (bought), past, transitive, reka ». Le reka à la fin est donné pour permettre la règle de transformation applicable aux verbes.

Enfin, il convient de mentionner que l'accent a été mis sur la performance. La base de données SqlLite duplique les données dans une table spéciale de recherche plein texte (FTS) qui est extrêmement rapide à interroger. Les utilisateurs commencent à taper et l'ensemble de la liste de mots est recherché pour une correspondance partielle. Cela prendrait un temps inacceptable à compléter avec les opérateurs "LIKE" normaux de la base de données. Une contrainte négative pour l'utilisation des tables SqlLite et FTS est que les performances de la base de données se dégradent avec les opérations d'écriture (modifications, insertions et suppressions) en raison du verrouillage des tables lors des mises à jour. Les listes de mots ne sont cependant pas constamment modifiées, donc la mise à jour des listes de mots pendant les périodes de maintenance est un compromis acceptable et une contrainte pour une base de données performante et sans coût. Les listes de mots qui restent statiques dans le cadre des règles de grammaire du Sepedi (démonstratifs, accords de sujet, etc.) sont codées en dur en PHP. De telles listes nécessitent une mise à jour manuelle mais permettent des gains de performance qui valent bien le compromis. Les choix de développement décrits ci-dessus devraient permettre à l'application de s'adapter facilement pour accueillir des listes de mots beaucoup plus grandes ou un dictionnaire électronique complet (modifié pour contenir les champs de base de données requis).

## 7. Utilisation du constructeur de relatives

Un prototype du générateur de phrases relatives est disponible sur www.sepedihelper.co.za et est brièvement décrit dans la section suivante.

L'utilisateur pourra accéder à l'outil directement à partir de l'adresse Web ou à l'avenir à partir d'un dictionnaire électronique ou d'un logiciel de traitement de texte, comme illustré à la figure 1:

p15-01.png

Figure 1 : Accès à l'outil de construction de relatives

Dans le dictionnaire, une icône supplémentaire (image d'une usine) permet à l'utilisateur de lancer l'outil, qui s'ouvre dans une fenêtre contextuelle ou dans le traitement de texte de l'utilisateur. Lorsque l'utilisateur travaille déjà dans le traitement de texte, une icône sur la barre d'outils lui permet de lancer l'outil. Le Relative Builder peut donc tout aussi bien être utilisé comme un composant de dictionnaire ou comme un assistant d'écriture. L'utilisateur du dictionnaire se verra offrir des conseils depuis l'article du dictionnaire de tous les lemmes anglais et sepedi qui sont pertinents pour la construction relative comme dans la Figure 1, colonne de gauche, par exemple who, what, which et tous les démonstratifs sepedi yo, ba, wo, etc. ainsi que le suffixe relatif -go. L'utilisateur qui a besoin d'aide pour construire une construction relative depuis un traitement de texte peut cliquer sur l'icône de l'usine dans la barre des tâches comme dans la Figure 1, colonne de droite.

L'outil offre actuellement une assistance pour les 18 types de relatifs listés dans la section 3.2 ci-dessus.

Les connaissances existantes de l'utilisateur à un moment donné sont prises en compte en lui offrant des choix, par exemple pour entrer des mots Sepedi directement ou pour passer par l'anglais. Dans le processus de construction donné ci-dessous, l'utilisateur souhaite exprimer en Sepedi la phrase "the children who love/like it", où "it" désigne "food". L'utilisateur quitte l'article de dictionnaire pour who en cliquant sur l'icône d'usine dans l'article pour who dans le dictionnaire électronique (ou consulte l'assistant en cliquant sur l'icône d'usine si l'assistant est accessible à partir d'un traitement de texte). Dans les deux cas, il/elle se voit présenter l'écran Sepedihelper de la Figure 2.

p16-01.png

Figure 2 : L'écran principal du constructeur de relatives Sepedi

L'utilisateur est informé que des informations cognitives à différents niveaux peuvent être obtenues en cliquant sur les icônes de point d'interrogation "?". L'utilisateur inexpérimenté ou novice peut obtenir des informations cognitives sur les relatifs directs et les relatifs directs avec un accord objet. Des exemples typiques sont donnés et quelques suggestions pour construire des constructions relatives sont également présentées, cf. Figure 3.

## Mode relatif :

Relatif exprime: qui/quoi fait quelque chose

## Présent

Structure la plus commune:

Exemple :

Positif :

Nom + démonstratif + accord sujet + verbe + go + objet

Monna yo a rekago puku.

## Négatif:

'L'homme qui achète un livre'

Monna yo a sa rekego puku.

'L'homme qui n'achète pas de livre'

Stratégie de négation:

sa ... verbe se termine en -e

Peut se produire avec un objet direct et indirect:

Monna yo a rekelago bana puku Objet indirect Objet direct

"L'homme qui achète pour les enfants un livre.

Les noms peuvent être remplacés par des pronoms :

Exemple (bana):

Monna yo a rekelago bona puku

Les noms d'objets peuvent également être remplacés par des accords d'objets :

Exemple :

Monna yo a ba rekelago puku

## Futur

Structure la plus commune:

Exemple :

Positif :

Nom + démonstratif + accord sujet + fut. + go + verbe + objet

Monna yo a tlogo reka puku.

Négatif:

'L'homme qui achètera un livre'

Monna yo a ka se rekego puku.

Stratégie de négation:

'L'homme qui n'achètera pas un livre' ka se … verbe se termine par -e

La combinaison ke = I + ka se devient nka se

Nka se reke puku 'Je n'achèterai pas le livre'

## Passé

Structure la plus commune:

Exemple :

Positif :

Nom + démonstratif + accord sujet + verbe + go + objet

Monna yo a rekilego puku.

Négatif:

'L'homme qui a acheté un livre'

Monna yo a sa rekago puku.

Stratégie de négation:

'L'homme qui n'a pas acheté un livre' sa + verbe au temps présent

Figure 3 : écran d'aide expliquant les bases de la construction de phrases relatives

La construction progressive et la phrase achevée seront affichées sur une ligne horizontale sous l'en-tête Phrase, comme dans la Figure 9. Initialement, cette ligne reflète tous les éléments requis et optionnels de la construction relative, par exemple [Choisir le nom sujet] et [Choisir le verbe] à remplacer étape par étape par des mots réels et des accords dans le processus de construction.

Pour l'étape 1, l'instruction est de choisir un nom. Si l'utilisateur connaît le mot en Sepedi, (il/elle) peut le taper, comme dans la Figure 4.

p18-01.png

Figure 4 : Insertion du nom sujet Sepedi à l'Étape 1 du constructeur de relatives

Le système présente le mot avec son (ses) équivalent(s) de traduction (actuellement à partir d'une base de données limitée). Dans une mise en œuvre complète, un ensemble plus complet d'entrées avec des traductions directes sera fourni. Les mots ainsi que les liens de navigation qui permettraient d'ouvrir la visualisation en tant qu'entrée de dictionnaire pour une aide plus complète avec un mot seront proposés. Les équivalents de traduction aident l'utilisateur à s'assurer qu'il a le bon nom Sepedi. Si l’utilisateur ne connaît pas le mot Sepedi, il lui suffit de taper le mot anglais pour trouver la traduction Sepedi et de sélectionner bana, l’élément Sepedi requis, comme dans la Figure 5:

p18-02.png

Figure 5 : Insertion du nom sujet Sepedi en tapant le nom anglais à l'Étape 1 du générateur de relatives

Le système effectue automatiquement une recherche de la catégorie grammaticale de bana, c'est-à-dire un nom de la Classe 2, et génère le démonstratif ba et l'accord sujet ba dans les deux champs suivants, c'est-à-dire le démonstratif généré et l'accord sujet généré ainsi que l'affichage de l'étape actuelle dans le processus de construction dans la ligne Phrase Complète Générée, c'est-à-dire bana ba ba invitant l'utilisateur à entrer le composant restant requis, c'est-à-dire le verbe, Figure 6.

p19-01.png

Figure 6 : Génération du démonstratif et de l'accord sujet dans le générateur de relatives Sepedi

L'utilisateur répète le même processus qu'à l'étape 1 pour entrer le verbe rata à l'étape 2. Le système ajoute automatiquement le suffixe relatif requis -go au verbe et invite l'utilisateur à ajouter un objet direct, Figure 7.

p19-02.png

Figure 7: La phrase relative en Sepedi pour les enfants qui aiment

L'utilisateur entre le nom objet dijo « food », le constructeur complète le relatif et demande à l'utilisateur s'il ou elle préférerait plutôt pronominaliser le nom objet, c'est-à-dire the children who love it. À ce stade, le système a déjà déterminé la catégorie grammaticale de dijo, c'est-à-dire un nom de la classe 8. Un choix est proposé entre l'insertion de l'accord objet di ou la substitution de dijo par son pronom tšona.

p20-01.png

Figure 8: La phrase relative en Sepedi pour les enfants qui aiment la nourriture

Si l'utilisateur choisit l'accord de l'objet, le système l'insère dans l'ordre syntaxique correct qui est préverbal.

p20-02.png

Figure 9: La phrase relative en Sepedi pour les enfants qui l’aiment

Considérons la même situation que dans les figures 8 et 9 pour un nom d'une classe nominale différente, comme dans les figures 10 et 11.

p20-03.png

Figure 10: L’expression relative en Sepedi pour les enfants qui aiment l’employé

p21-01.png

Figure 11 : La phrase relative Sepedi pour les enfants qui l'aiment

Dans la Figure 10, le nom est modiredi (employé) qui appartient à la classe 1 et l'accord de l'objet de la classe 1 est mo. Ainsi, le système a correctement généré les accords des objets pour dijo et modiredi comme di versus mo respectivement.

## 8. Études utilisateurs

Réfléchir sur les études utilisateurs n'est pas l'objectif de cet article — les retours des utilisateurs seront traités plus en détail dans une publication à venir. Récemment, deux études utilisateurs totalisant 109 utilisateurs ont été menées sur le Sepedihelper et la construction relative en particulier. Ces études, dont certaines ont été réalisées en classe par des étudiants sur leurs téléphones portables, indiquent que la plupart des utilisateurs échouent à produire correctement des phrases avec "qui" sans aide externe et ont beaucoup bénéficié des conseils de l'assistant d'écriture. Dans ces études, l'utilisateur devait d'abord tenter la compilation de la phrase et ensuite utiliser l'assistant d'écriture. La valeur de l'assistant était claire. Les problèmes les plus typiques en ce qui concerne la production d'une phrase «qui» sont résumés comme suit:

Mode incorrect

Position incorrecte du sujet dans la phrase

Démonstratif et/ou accord sujet omis

Morphème de négation erroné ou morphème de négation dans une position syntaxique incorrecte

N'a pas changé l'accord de la classe 1 en a

Omission du suffixe relatif

Orthographe incorrecte / division de mots

Bien fait – pas de conseils, mais confirmation de l'outil

Les utilisateurs ont généralement considéré l'outil comme convivial et facile à utiliser.

## 9. Conclusion et travaux futurs

Le soutien à l'utilisateur par le biais de directives (et d'autres mécanismes de soutien) pour les structures grammaticales complexes permet à l'utilisateur de naviguer par le chemin le plus court vers les informations qu'il recherche dans un dictionnaire électronique sans avoir à passer par de longues et souvent compliquées représentations de type grammatical de structures grammaticales complexes. Un tel soutien est toujours disponible à la demande, c'est-à-dire que l'utilisateur n'est pas obligé de passer par de tels mécanismes de soutien s'il estime que les données "standard" dans le dictionnaire électronique sont suffisantes pour résoudre son besoin d'information dans une situation donnée. Toutefois, si plus d'informations sont nécessaires ou si la présentation standard de l'information (que ce soit dans le dictionnaire électronique, dans des textes externes ou dans des outils de référence) est trop difficile ou complexe pour être facilement comprise, l'utilisateur disposerait d'un mécanisme alternatif (ou de mécanismes alternatifs), accessible à la demande à partir du dictionnaire électronique (ou à partir d'un traitement de texte ou d'une application autonome) pour obtenir les informations pertinentes.

Les fonctions de guidage direct proposées combattent également avec succès la surcharge d'informations et répondent aux besoins non seulement de l'apprenant de la langue mais aussi de l'utilisateur occasionnel du dictionnaire; sa flexibilité vise à fournir une étape vers l'individualisation. Différents points d'accès sont disponibles pour l'utilisateur en fonction de ses connaissances préexistantes. Il ne s'agit donc pas d'un outil basé sur les profils.

Nous envisageons que de tels mécanismes soient mis en œuvre sous forme de "modules plug-in" dans les entrées de lemmes spécifiques d'un dictionnaire électronique, c'est-à-dire qu'un lien/bouton supplémentaire est affiché à l'utilisateur à l'écran qu'il peut suivre à la demande. De tels outils pourraient donc être utilisés comme des outils d'écriture intégrés dans un traitement de texte, à nouveau activés par l'utilisateur à la demande, si celui-ci a besoin de vérifier la formulation correcte d'une construction grammaticale complexe, c'est-à-dire de vérifier si sa propre construction d'origine est correcte grammaticalement. De telles fonctionnalités supplémentaires pourraient faire partie de nos futurs travaux — cela est différent de la construction d'une phrase dans un traitement de texte (ou un outil lié à un dictionnaire), et plutôt similaire aux vérificateurs d'orthographe et de grammaire qui se produisent actuellement dans les logiciels de traitement de texte populaires.

Les travaux futurs comprennent la mise en œuvre à grande échelle du support utilisateur pour les structures complexes proposées dans cet article en tant que module dans les dictionnaires électroniques. L'identification et la catégorisation de techniques d'appui supplémentaires et le développement de prototypes et la mise en œuvre à grande échelle de ces techniques d'appui supplémentaires sont également envisagés, ainsi que l'identification d'autres structures grammaticales complexes pour lesquelles des techniques d'appui aux utilisateurs supplémentaires pourraient devoir être développées. Nous étudierons également la possibilité de réutiliser tous ces modules pour le soutien des utilisateurs dans les traitements de texte et les outils d'écriture, ainsi que pour l'enseignement des langues et l'apprentissage des langues assisté par ordinateur (CALL).

## Remerciements

Cette recherche est (a) menée dans le cadre du projet SeLA (Scientific e-Lexicography for Africa), soutenu par une subvention du ministère allemand de l'Éducation et de la Recherche, BMBF, administrée par le DAAD et (b) soutenue en partie par la Fondation nationale de recherche d'Afrique du Sud (numéros de référence uniques spécifiques aux subventions 85763 et 95925). Les bénéficiaires de la subvention reconnaissent que les opinions, les résultats et les conclusions ou recommandations exprimés dans toute publication générée par la recherche soutenue par la NRF sont ceux de l'auteur, et que la NRF n'accepte aucune responsabilité à cet égard.

## Notes

* Cet article représente le suivi d’une étude de conception initiale pour le support utilisateur dans des structures grammaticales complexes présentée à Euralex 2014 (Prinsloo et al. 2014). Le site Sepedihelper. co.za a été présenté à eLex 2015 (Prinsloo et coll., 2015).

## Références

Alonso Ramos, M., M. Garcìa Salido and O. Vincze. 2014. Towards a Collocation Writing Assistant for Learners of Spanish.

Faaß, G. and J. Ruppenhofer (Eds.). 2014. Workshop Proceedings of the 12th Edition of the KONVENS Conference, Hildesheim, Germany, October 8–10, 2014: 77-88. Hildesheim: Universitätsverlag Hildesheim.

Bertels, A. and S. Verlinde. 2011. La lexicographie et l'analyse de corpus: nouvelles perspectives. Meta: Journal des Traducteurs 56(2): 247-265.

Bosch, S.E. and G. Faaß. 2014. Towards an Integrated e-Dictionary Application — The Case of an English to Zulu Dictionary of Possessives. Abel, Andrea, Chiara Vettori and Natascia Ralli (Eds.). 2014. Proceedings of the XVI EURALEX International Congress: The User in Focus, 15-19 July 2014, Bolzano/Bozen: 739-747. Bolzano/Bozen: EURAC Research.

Bothma, T.J.D. 2011. Filtering and Adapting Data and Information in the Online Environment in Response to User Needs.

Fuertes-Olivera, P.A. and H. Bergenholtz (Eds.). 2011: 71-102.

Bothma, T.J.D., U. Heid and D.J. Prinsloo. 2013. Implementing Decision Support for Text Production in e-Dictionaries. Electronic Lexicography in the 21st Century: Thinking Outside the Paper. Institute of the Estonian Language and Trojina, Institute for Applied Slovene Studies, 17–19 October 2013, Tallinn, Estonia.

Bothma, T.J.D. and S. Tarp. 2012. Lexicography and the Relevance Criterion. Lexikos 22: 86-108.

Buyse, K. and S. Verlinde. 2013. Possible Effects of Free On Line Data Driven Lexicographic Instruments on Foreign Language Learning: The Case of Linguee and the Interactive Language Toolbox. Procedia: Social and Behavioral Sciences 95: 507-512.

De Schryver, G.-M. 2003. Lexicographers' Dreams in the Electronic-Dictionary Age. International Journal of Lexicography 16(2): 143-199.

Fuertes-Olivera, P.A. and H. Bergenholtz (Eds.). 2011. e-Lexicography. The Internet, Digital Initiatives and Lexicography. London/New York: Continuum.

Fuertes-Olivera, P.A. and S. Tarp. 2014. Theory and Practice of Specialised Online Dictionaries. Lexicography versus Terminography. Lexicographica. Series Maior 146. Berlin/Boston: De Gruyter Mouton.

Gouws, R.H. and D.J. Prinsloo. 2005. Principles and Practice of South African Lexicography. Stellenbosch: SUN PReSS.

Lombard, D.P., E.B. van Wyk and P.C. Mokgokong. 1985. Introduction to the Grammar of Northern Sotho. Pretoria: Van Schaik.

Poulos, G. and L.J. Louwrens. 1994. A Linguistic Analysis of Northern Sotho. Pretoria: Via Afrika.

Prinsloo, D.J. and S.E. Bosch. 2012. Kinship Terminology in English–Zulu/Northern Sotho Dictionaries - A Challenge for the Bantu Lexicographer. Fjeld, Ruth Vatvedt and Julie Matilde Torjusen (Eds.). 2012. Proceedings of the 15th Euralex International Congress, 7–11 August 2012: 296-303. Oslo: Department of Linguistics and Scandinavian Studies, University of Oslo.

Prinsloo, D.J., T.J.D. Bothma and U. Heid. 2014. User Support in e-Dictionaries for Complex Grammatical Structures in the Bantu Languages. Abel, Andrea, Chiara Vettori and Natascia Ralli (Eds.). 2014. Proceedings of the XVI EURALEX International Congress: The User in Focus, 15-19 July 2014, Bolzano/Bozen: 819-827. Bolzano/Bozen: EURAC Research.

Prinsloo, D.J., U. Heid, T.J.D. Bothma and G. Faaß. 2011. Interactive, Dynamic Electronic Dictionaries for Text Production.

Kosem, I. and K. Kosem. 2011. Electronic Lexicography in the 21st Century. New Applications for New Users. Proceedings of eLex 2011, Bled, 10–12 November 2011: 215-220. Ljubljana: Trojina, Institute for Applied Slovene Studies. http://www.trojina.si/elex2011/elex2011_proceedings.pdf.

Prinsloo, D.J., U. Heid, T.J.D. Bothma and G. Faaß. 2012. Devices for Information Presentation in Electronic Dictionaries. Lexikos 22: 290-320.

Prinsloo, D.J., Daniel Prinsloo and J.V. Prinsloo. 2015. A Writing Tool for Sepedi. E-Lex 2015. Herstmonceux Castle, United Kingdom, 11–13 August 2015.

Taljard, E. and D.J. Prinsloo. 2013. Lexicographic Treatment of So-called Cattle Colour Terms in Northern Sotho. Paper delivered at AFRILEX 2013 — 18th Annual International Conference of the African Association for Lexicography, Nelson Mandela Metropolitan University, Port Elizabeth, South Africa, 2–5 July 2013.

Tarp, S. 2008. Lexicography in the Borderland between Knowledge and Non-Knowledge. General Lexicographical Theory with Particular Focus on Learner's Lexicography. Lexicographica Series Maior 134. Tübingen: Niemeyer.

Tarp, S. 2011. Lexicographical and Other e-Tools for Consultation Purposes: Towards the Individualization of Needs Satisfaction.

Fuertes-Olivera, P.A. and H. Bergenholtz (Eds.). 2011: 54-70.

Tarp, S. 2012. Online Dictionaries: Today and Tomorrow. Lexicographica 28: 253-267.

Van Wyk, E.B., P.S. Groenewald, D.J. Prinsloo, J.H.M. Kock and E. Taljard. 1992. Northern Sotho for First-Years. Pretoria: Van Schaik.

Verlinde, S. 2011. Modelling Interactive Reading, Translation and Writing Assistants.

Fuertes-Olivera, P.A. and H. Bergenholtz (Eds.). 2011: 275-286.

Verlinde, S., P. Leroyer, and J. Binon. 2010. Search and You Will Find. From Stand-alone Lexicographic Tools to User Driven Task and Problem-oriented Multifunctional Leximats. International Journal of Lexicography 23(1): 1-17.

Wanner, L., S. Verlinde and M. Alonso Ramos. 2013. Writing Assistants and Automatic Lexical Error Correction: Word Combinatorics. Electronic Lexicography in the 21st Century: Thinking Outside the Paper. Proceedings of the eLex 2013 Conference, 17–19 October 2013, Tallinn, Estonia: 472-487. Ljubljana/Tallinn: Trojina, Institute for Applied Slovene Studies/Eesti Keele Instituut.

Ziervogel, D. 1969. Handboek van Noord-Sotho. Pretoria: Van Schaik.
