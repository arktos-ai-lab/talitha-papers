> Machine translation (fr) of "A Computational Approach to Zulu Verb Morphology within the Context of Lexical Semantics" by Sonja E. Bosch, Laurette Pretorius, https://lexikos.journals.ac.za/pub/article/view/1398, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Une approche computationnelle de la morphologie des verbes zoulous dans le contexte de la sémantique lexicale

Sonja E. Bosch, Laurette Pretorius

**Affiliations**  
Sonja E. Bosch, Department of African Languages, University of South  
Africa, Pretoria, South Africa (),  
and  
Laurette Pretorius, School of Interdisciplinary Research and  
Graduate Studies, University of South Africa, Pretoria,  
South Africa ()

## Résumé

La question de recherche centrale qui est abordée dans cet article est la suivante : Comment ZulMorph, un analyseur morphologique à états finis pour le zoulou, peut-il être utilisé pour ajouter de la valeur à la sémantique lexicale du zoulou avec une référence spécifique aux verbes zoulous? Le verbe est la catégorie de mot la plus complexe en zoulou. En raison de la nature agglutinante de la morphologie zouloue, des informations limitées peuvent être extraites informatiquement d'un texte zoulou courant sans le soutien d'une analyse morphologique informatique suffisamment fiable au moyen de laquelle les significations essentielles de, entre autres, les verbes peuvent être exposées. Dans cet article, nous décrivons une approche basée sur le corpus pour ajouter le sens anglais aux racines de verbes étendues en zoulou, améliorant ainsi ZulMorph en tant que base de connaissances lexicales.

## Mots-clés

Morphologie des verbes zoulous, extensions de verbes, sémantique lexicale, analyse morphologique computationnelle, ZulMorph, base de connaissances lexicales zouloues, bitext

Opsomming: 'n Rekenaarmatige benadering tot Zoeloe werkwoordmorfologie binne die konteks van leksikale semantiek. Die sentrale navorsingsvraag wat in hierdie artikel onder die loep kom, is: Hoe kan ZulMorph, 'n eindige toestand morfologiese ontleder vir Zoeloe, gebruik word om waarde toe te voeg tot Zoeloe leksikale semantiek, met spesifieke verwysing na Zoeloe werkwoorde? Die werkwoord is die mees komplekse woordkategorie in Zoeloe. As gevolg van die agglutinerende aard van Zoeloe morfologie kan net beperkte inligting sonder die ondersteuning van voldoende betroubare rekenaarmatige morfologiese analise uit lopende Zoeloe teks onttrek word. Die morfologiese inligting stel essensiële betekenisse van, onder andere, werkwoorde, bloot. In hierdie artikel beskryf ons 'n korpusgebaseerde benadering om die Engelse betekenis aan uitgebreide werkwoordwortels van Zoeloe toe te ken en sodoende ZulMorph as leksikale kennisbasis uit te brei.

Sleutelwoorde: ZOELOE WERKWOORDMORFOLOGIE, WERKWOORDUITBREIDINGS, LEKSIKALE SEMANTIEK, REKENAARMATIGE MORFOLOGIESE ANALISE, ZULMORPH, ZOELOE LEKSIKALE KENNISBASIS, BITEKS

## 1. Introduction

Le rôle intégral d'Internet et du web mondial dans la facilitation de la production et de la consommation d'énormes quantités d'informations dans l'espace numérique dépend de la capacité des ordinateurs à effectuer une grande variété de tâches impliquant la langue humaine. Cela nécessite, entre autres, des approches computationnelles pour représenter et comprendre la connaissance du monde d'une part, et la connaissance du langage humain sous une forme traitable par machine d'autre part. Au centre de cet effort se trouve la notion de sens ou de sémantique, et plus spécifiquement la sémantique lexicale, généralement définie comme l’étude linguistique du sens des mots individuels, et les liens liés au sens entre les mots. En outre, la recherche contemporaine en sémantique lexicale en tant que telle s’appuie également sur le traitement du langage naturel (NLP) pour un large éventail d’approches informatiques et sur de grands corpus électroniques qui ont « révolutionné les possibilités d’enquêter sur les modèles d’utilisation dans le langage réel à travers les genres et les cultures et de développer davantage les idées probabilistes basées sur l’utilisation » (Paradis 2012).

Les tâches typiques de la sémantique lexicale computationnelle incluent la désambiguïsation du sens des mots dans un contexte, le calcul de la similarité et de la relation entre les mots, ainsi que d'autres relations entre les mots, et l'étiquetage des rôles sémantiques (Jurafsky et Martin 2009). À leur tour, les applications de TAL telles que la traduction automatique, les systèmes de questions-réponses, la recherche d'information, l'extraction d'information, la classification de textes et les agents conversationnels multilingues, pour n'en citer que quelques-unes, s'appuient sur ces tâches de base pour réaliser un espace numérique dans lequel les utilisateurs de diverses langues peuvent participer à la production et à la consommation interlingues de connaissances. L'exécution de tâches de sémantique lexicale computationnelle dans plusieurs langues apporte la complexité supplémentaire de nécessiter un accès au support NLP dans plusieurs langues. Pour les langues sous-dotées, il est devenu courant d'utiliser une langue bien dotée comme l'anglais comme une sorte de langue pivot pour fournir le sens des mots et la sémantique lexicale interlingue.

La connaissance sémantique lexicale a jusqu'à présent été capturée principalement par deux approches. "La première est l'approche basée sur la connaissance, dans laquelle la connaissance linguistique humaine est encodée directement sous une forme structurée, aboutissant à divers types de bases de connaissances lexicales. La seconde est l'approche basée sur le corpus, dans laquelle la connaissance sémantique lexicale est apprise à partir de corpus et ensuite représentée de manière soit explicite, soit implicite." (Gurevych et al. 2016: xiii). D'une manière générale, les bases de connaissances lexicales sont des bases de connaissances qui fournissent des informations lexicales sur les mots d'une langue particulière.

Dans cet article, l'accent est mis sur le zoulou, une langue officielle de l'Afrique du Sud, qui se caractérise, entre autres, par sa riche morphologie agglutinante dans laquelle le verbe est la catégorie de mot la plus complexe. Malgré son statut officiel, le zoulou est considéré comme une langue sous-dotée. Lorsqu'on traite des langues sous-dotées, il est courant d'utiliser autant que possible les données et les ressources linguistiques disponibles. Pour cette raison, les deux types d'approches de la connaissance sémantique lexicale sont employés : les connaissances linguistiques/lexicales expertes élaborées à la main sous forme exploitable par machine ainsi que les volumes croissants de corpus de textes électroniques en zoulou. Il y a aussi une justification linguistique plus profonde pour employer ces deux approches complémentaires: La première exploite la régularité de la structure linguistique — dans notre cas, la structure morphologique de base et les significations dites prévisibles associées aux morphèmes, dans ce cas les extensions verbales. La seconde tient compte des irrégularités, des idiosyncrasies qui se produisent dans toutes les langues, et de la signification lexicalisée "imprévisible" des racines verbales étendues. Plus spécifiquement, nous montrons comment ZulMorph, un analyseur morphologique à états finis complet élaboré à la main pour le zoulou, et la Constitution sud-africaine (SAC), un petit corpus parallèle anglais–zoulou disponible électroniquement qui est un document officiel de la plus haute importance, traduit dans toutes les langues officielles, peuvent contribuer à la sémantique lexicale du zoulou avec l'anglais comme langue pivot.

## 2. Approche de base

Une base de connaissances lexicales (LKB) est une base de connaissances numérique "qui fournit des informations lexicales sur les mots" (Gurevych et al. 2016). Conceptuellement, l'unité ou l'entrée la plus basique dans une base de connaissances lexicales est le soi-disant couple (lemme, sens) 2. Bien que notre objectif ultime soit de construire de tels couples pour tous les mots du zoulou, les noms et les verbes sont spécifiquement importants puisqu'ils jouent un rôle central dans la représentation des connaissances — les noms nomment généralement des concepts sur lesquels des informations sont représentées et les verbes expriment souvent des relations entre les concepts. De plus, les verbes sont la catégorie de mot morphologiquement la plus complexe en zoulou. Le verbe dans les langues bantoues, en général, incorpore une grande quantité d'informations, au point qu'il peut même se tenir seul comme une phrase. C’est pour cette raison que nous nous concentrons sur cette dernière catégorie de mots dans cet article.

Nous proposons une approche computationnelle basée sur ZulMorph. En tant qu'analyseur morphologique à états finis complet et élaboré à la main, ZulMorph ne contient pas seulement les lemmes de la plupart des mots zoulous, basés sur divers dictionnaires papier, d'autres ressources linguistiques et manuels de zoulou (Pretorius et Bosch 2003 ; Bosch et Pretorius 2006), mais il est également, à notre avis, le modèle le plus complet de la structure morphologique des mots zoulous. Ainsi, lorsqu'il est présenté avec un mot zoulou valide, il fournit le lemme dans le cadre de l'analyse morphologique complète du mot. Ce que ZulMorph ne fournit pas encore, c'est la signification du lemme.

Représenter le sens, également souvent appelé le sens d'un lemme, est bien connu pour être difficile (voir, par exemple, Faruqui 2016) et a été étudié de manière approfondie pour une langue comme l'anglais, généralement considérée comme une langue bien étudiée et numériquement bien dotée en ressources. Jurafsky et Martin (2009) fournissent une excellente introduction et un aperçu des approches computationnelles de la représentation de la signification et du sens des mots en anglais. Par conséquent, puisque les approches et les ressources de représentation du sens des mots computationnelles (Lazaridou et al. 2013) pour le zoulou ne sont pas facilement disponibles, nous proposons une approche interlingue avec l'anglais comme langue pivot pour fournir le sens d'un lemme zoulou. Plus spécifiquement, nous améliorons ZulMorph pour afficher un lemme, ainsi que sa traduction équivalente en anglais comme la signification du lemme. Nous proposons alors que ZulMorph, doté de cette capacité supplémentaire, en tant que base de connaissances lexicales de base (LKB) du zoulou, permette à l'utilisateur de s'appuyer sur l'infrastructure computationnelle riche de la représentation du sens des mots en anglais pour des traitements et applications ultérieurs.

La structure de l'article est la suivante : la section 2 décrit l'approche suivie pour traiter le problème énoncé. La section 3 fournit un bref aperçu de la morphologie des verbes zoulous avec une référence spécifique aux extensions de verbes, à leur complexité, à leur prévisibilité de sens et aux problèmes de lexicalisation connexes. Nous mettons spécifiquement l'accent sur les défis morphologiques (lemme) et sémantiques (signification). Dans la section 4, ZulMorph est présenté comme une approche de la lemmatisation. Comme précédemment, l'accent est mis sur les verbes, leurs racines et leurs extensions. Dans la section 5, l'élaboration à la main d'un LKB de base en zoulou à partir de dictionnaires papier existants et de textes de grammaire comme un "instantané" de l'information sémantique lexicale en zoulou est présentée. Dans la section 6, l'accent est mis sur une approche basée sur le corpus pour extraire semi-automatiquement de nouvelles racines verbales, de nouvelles extensions et de nouvelles significations lexicalisées 3 pour l'ajout possible au LKB basé sur ZulMorph. La section 7 conclut l'article et propose des suggestions pour les travaux futurs.

## 3. Morphologie des verbes zoulous

La composition morphologique du verbe est considérablement plus complexe que celle de toute autre catégorie de mots en zoulou. Un certain nombre de cases, précédant et suivant également la racine verbale, peuvent contenir de nombreux morphèmes ayant des fonctions telles que la dérivation, la flexion du temps-aspect et le marquage des arguments nominaux. Les exemples sont la référence croisée du sujet et de l'objet au moyen de marqueurs spécifiques de classe (ou de personne/nombre), d'affixes locatifs, de morphèmes distinguant les formes verbales en position finale et non finale, de morphèmes de négation et ainsi de suite. Dans cet article, nous nous concentrons sur les morphèmes dits d’extension verbale (Poulos et Msimang 1998: 183-207). Comme c'est le cas pour la plupart des langues bantoues, la morphologie verbale complexe du zoulou est caractérisée par l'utilisation de ce que l'on appelle des extensions verbales pour étendre ou adapter le sens d'un verbe particulier. Au moyen d'une extension verbale ou d'une combinaison d'extensions « des variations définies de sens sont dérivées, des variations qui en anglais ne peuvent être faites que par l'utilisation de verbes auxiliaires, d'adverbes ou de prépositions » (Doke 1973: 135).

Dans la morphologie flexionnelle du zoulou, la signification de base d'une racine verbale en zoulou peut donc être modifiée en suffixant un ou plusieurs morphèmes d'extension à la racine verbale 4, par ex.

-phind-a -verb.root-terminative

'répéter, refaire, revenir, revenir en arrière, plier, faire double, dupliquer'

-phind-an-a -verb.root-reciproc.ext-terminative

-phind-el-a -verb.root-appl.ext-terminative

'plier l'un dans l'autre/enrouler ensemble'

répéter pour, plier pour ; revenir

p05-01.png

Il est significatif que la racine verbale -phind puisse utiliser 22 combinaisons différentes d'extensions verbales dont 6 figurent comme entrées principales dans le Zulu–English Dictionary (ZED) (1964: 662-663). Dans les pages liminaires (ZED 1964 : ix), il est indiqué que des entrées distinctes ont été créées pour les « dérivés verbaux » (radicaux verbaux étendus) qui « transmettent un sens ou une utilisation idiomatique non déductible de la signification inhérente de la forme dérivée », par exemple.

p05-02.png

Dans les autres cas, lorsque la signification inhérente de la forme dérivée peut être facilement déduite du radical du verbe de base, les formes dérivées sont listées entre parenthèses après l'entrée de la forme de base, par exemple,

(3) -pikiz-a

'se remuer, se balancer'

(pass. -pikizwa; ap. -pikizela; caus. -pikizisa)

Selon Wilkes (1971: 261), il n'y a théoriquement aucune limite au nombre d'extensions de verbe qui peuvent être suffixées à une racine de verbe. Cependant, la base de données de plus de 6000 exemples collectés pour son étude (Wilkes op. cit.) contenait très peu d'exemples avec plus de trois extensions de verbes utilisées simultanément.

En résumé, les extensions verbales sont une caractéristique clé des verbes zoulous et de leurs significations et doivent être prises en compte dans une LKB pour le zoulou, tant en termes des significations facilement déductibles que des usages lexicalisés et idiomatiques.

## 3.1 Défis morphologiques

Dans une approche morphologique basée sur des règles, voici des exemples de défis morphologiques (morphotactique et règles d'alternance morphophonologique) rencontrés en ce qui concerne les extensions de verbes :

(a) Certaines racines verbales de base ressemblent à des racines verbales étendues, par exemple la racine verbale -hlangan-'se réunir; s'unir; se connecter' dans laquelle le morphème -an- ressemble à l'extension réciproque. Dans ce cas, il ne s'agit pas d'une extension mais d'une partie de la racine du verbe.

(b) La palatalisation à base de règles se produit lors de la formation de passifs lorsque la syllabe finale d'une racine verbale commence par une consonne bilabiale, également lorsque cette racine verbale est séparée de l'extension passive -w- par une autre extension, par exemple,

-boph-a

-verb.root-terminative

-bosh-w-a

-verb.root-pass.ext-terminative

-boph-el-a -verb.root-appl.ext-terminative 'attacher pour, emprisonner pour' -bosh-el-w-a

-verb.root-appl.ext-pass.ext-terminative

Occasionnellement, cependant, des idiosyncrasies se produisent lorsque les bilabiales apparaissant ailleurs dans la racine du verbe sont palatalisées, par ex.

(5)

(5) ezisetshenziswa 'that are used' -sebenz-is-w-a -verb.root-caus.ext-pass.ext-terminative -setshenz-is-w-a (not -sebenz-is-w-a* as expected)

(c) The order of extensions is not always fixed. For instance the passive extension usually follows other extensions, e.g.

p06-01.png

-verb.root-appl.ext-pass.ext -terminative

Dans certains cas, le réciproque peut, cependant, suivre l'extension passive, par exemple,

-akh-el-w-an-a 'être construit l'un pour l'autre' -radical-verbe-appl.ext-pass.ext-récip.ext -terminatif (cf. Van Eeden 1956: 657)

Il convient de noter que nous ne traitons pas séparément des racines verbales qui se terminent par -k- et -l- et qui sont sujettes à diverses modifications dans la formation du causatif (par exemple -vuk-is-a > vu-s-a; -vel-is-a > -ve-z-a). La raison en est que de telles racines étendues sont lemmatisées en tant que telles dans la plupart des dictionnaires, par exemple Dent et

lier, attacher, boutonner

être attaché, fixé, boutonné

'être lié pour, être emprisonné pour'

Nyembezi (1969: 506-507) contains the entries -vuka (v) 'wake up; rise up' and -vusa (v) 'awaken; rouse up; warn against danger; lift up'.

## 3.2 Les défis sémantiques

Alors que la signification de base des racines verbales est facilement accessible à partir de dictionnaires existants, le défi sémantique réside dans les significations étendues ou lexicalisées qui surviennent lorsque la racine verbale est étendue au moyen d'une variété et d'une combinaison d'extensions verbales. Dans la plupart des descriptions grammaticales des langues bantoues, les extensions verbales sont considérées comme des suffixes flexionnels puisque "elles ne changent pas la catégorie de mot à laquelle un mot appartient, mais ajoutent une signification régulière et prévisible au mot" (Kosch 2006: 109). Les significations prévisibles des racines verbales étendues peuvent être résumées comme dans le Tableau 1 5 :

p07-01.png

Tableau 1: Significations prévisibles des extensions verbales en zoulou

Toutes les racines verbales ne peuvent pas prendre toutes les extensions arbitrairement, car il existe des restrictions sur les combinaisons de certaines significations (Poulos et Msimang 1998: 183). Les exemples suivants sont agrammaticaux (*) car l'extension neutre est incompatible avec la signification des deux verbes et signifie donc une restriction sémantique :

-ephuk-a 'se briser; mourir soudainement' > -ephuk-ek-a*

-shon-a 'couler, descendre, mourir etc.' > -shon-ek-a*

Des exceptions se produisent lorsque le sens d'une racine verbale étendue est lexicalisé, et devient donc imprévisible dans une large mesure. Kosch (2006: 106) distingue une extension telle que le causatif qui est sujette à la lexicalisation en combinaison avec certaines racines verbales. Le résultat est un sens imprévisible et une manifestation de propriétés dérivationnelles, par exemple.

(8a) bon-a

-verb.root-terminative

'voir'

p08-01.png

L'extension applicative est également utilisée pour indiquer "dans une direction" lorsqu'elle est suivie d'un nom indiquant un lieu, par exemple,

(9)

-gijim-el-a ezintabeni

-verb.root-appl.ext-terminative

Un cas intéressant est celui des significations des verbes -khohla « échapper à la mémoire, glisser de la mémoire » et -khola « satisfaire, avoir confiance en », dans le sens où ils sont utilisés de manière inattendue comme verbes transitifs au passif, par exemple,

p08-02.png

Le phénomène de sens prévisible versus lexicalisé a été considéré sous divers angles qui sont importants pour notre approche computationnelle de la sémantique lexicale des verbes en zoulou.

D'une part, la nature prévisible de la signification a été documentée et fournit une justification pour nous d'inclure une telle régularité dans notre modèle computationnel de sémantique lexicale verbale zouloue à travers l'annotation sémantique «standard» (basée sur des règles) des extensions de verbes dans ZulMorph. Selon Wilkes (1971: 50-51) l'ajout d'une extension de verbe en zoulou n'implique pas une modification radicale de l'aspect lexical-sémantique d'un verbe puisque cela reste fondamentalement le même. La modification qui a lieu est celle de la manière dont un processus progresse ou est exécuté, alors que la nature du processus reste inchangée. Dans les cas où des combinaisons d'extensions verbales sont suffixées à un verbe, c'est seulement le premier suffixe après la racine verbale de base qui le modifie. Chacune des extensions suivantes modifie à son tour la modification précédente (racine étendue). Ce processus de modification est démontré dans la Figure 1. Nous revenons à ce séquençage des extensions et de leurs significations "composites" dans la Section 5.1.

D'autre part, Chabata (1998 : 146) souligne que les extensions verbales dans la langue bantoue Shona sont considérées comme des morphèmes dérivationnels et non des morphèmes flexionnels, l'une des raisons étant qu'« elles modifient généralement les significations des racines verbales en question de manière hautement significative ». Cela suggère qu'il y a de bonnes raisons de prévoir également dans notre LKB zoulou pour

Les extensions de verbe 'chercher refuge dans les montagnes' ont des significations lexicalisées "imprévisibles". Celles-ci ne sont pas systématiques et ne peuvent pas être capturées au moyen de règles. Ils doivent être trouvés individuellement, principalement grâce à des approches fondées sur le corpus, et ajoutés à la LKB dans le cadre de son entretien et de son amélioration continue.

p09-01.png

Figure 1 : Associativité à gauche du sens compositionnel de la racine de verbe étendue -boniselan-, avec 'let see' lexicalisé comme 'show'.

## 4. Morphologie et lemmatisation computationnelles des verbes zoulous

Avant de fournir les détails essentiels de ZulMorph comme base pour une LKB basique en zoulou, nous développons la notion de paire de sens de mot en zoulou, dans ce cas pour les verbes.

## 4.1 Qu'est-ce que le couple lemme et sens du mot d'un verbe zoulou ?

Nous commençons par illustrer au moyen d'un exemple ce qu'est une paire de sens de mot — une paire (lemme, signification) en anglais. Nous utilisons ensuite cela pour expliquer la notion de paire de sens de mot zoulou — une paire de sens de mot dans laquelle le lemme est en zoulou et sa signification est la traduction équivalente en anglais 6.

Exemple 1: 'travels' est un mot dans la phrase anglaise 'He travels to Johannesburg.' La signification appropriée de « travels », selon le Princeton wordNet 7, est « undertake a journey or trip ». Le lemme de « travels » est « travel » 8 et la paire de sens de mot en anglais est donc (travel, undertake a journey or trip).

Mais qu’est-ce qui constitue le lemme et la paire de sens d’un verbe zoulou? Quatre aspects importants doivent être abordés:

(i) Lemmatisation par analyse morphologique: une approche standard de la lemmatisation se fait par analyse morphologique computationnelle (Jurafsky et Martin 2009: 645). Pour le zoulou, la structure morphologique agglutinante complexe d'un verbe zoulou inclut, entre autres, la racine verbale et ses extensions verbales. Aux fins de la sémantique lexicale verbale zouloue, la racine verbale avec ses extensions, c'est-à-dire la racine verbale étendue, constitue le lemme du verbe zoulou. Cette décision est basée sur l'idée que la sémantique lexicale du verbe zoulou est déterminée par la racine verbale ET ses extensions puisque, comme nous l'avons vu dans la section 3, les extensions sont des suffixes à signification changeante de la racine. Cet aspect est abordé à la section 4.3;

(ii) Attribuer un sens sous la forme de sa traduction anglaise équivalente à la racine du verbe. Cet aspect est abordé dans la Section 4.4;

(iii) Attribuer une signification anglaise aux extensions du verbe afin qu'elles puissent être combinées (composées) avec la signification de la racine du verbe. Cet aspect est abordé à la section 4.4;

(iv) Combiner les informations dans (ii) et (iii) pour obtenir un lemme et une paire de sens de mot pour tout verbe zoulou donné dans lequel le sens est fourni comme l'équivalent de la traduction anglaise du lemme zoulou, l'anglais étant notre langue pivot.

Mais comment cette signification composite du lemme zoulou, telle que définie en (i), est-elle obtenue? Dans le Tableau 1 de la Section 3.2, les significations prévisibles des extensions verbales respectives sont données et la question se pose maintenant de savoir comment une séquence de significations est combinée en une seule signification pour la racine verbale étendue en tant que lemme zoulou. Pour répondre à cette question, nous nous appuyons sur la nature compositionnelle de gauche à droite de la signification de la racine verbale et de sa séquence d'extensions, comme déjà documenté par Wilkes (1971) (voir Section 3.2 et Figure 1). Nous illustrons cela au moyen de l'Exemple 3. Bien que nous fondions principalement notre modélisation de la signification "composite" sur la signification prévisible des extensions, nous nous intéressons également à la signification lexicalisée, le cas échéant.

Exemple 2 : Considérons le mot uyahamba 'il voyage'. Par analyse morphologique (voir exemple (2a)) nous obtenons le lemme hamb 9. La paire de sens de mot appropriée est (hamb, travel). Dans d'autres applications 10 le lemme hamb peut alors être lié au sens original de Princeton WordNet "undertake a journey or trip" via l'équivalent de traduction anglais 'travel'. Pour les mots uyahambisa et uyahambela, les paires de sens sont (hambis, cause to travel) et (hambel, travel on behalf of/travel towards) ou (hambel, visit) si le sens lexicalisé de (2b) est utilisé. De manière similaire, le lien avec le Princeton WordNet pourrait donner (hambis, cause to undertake a journey or trip) et (hambel, undertake a journey or trip on behalf of) ou (hambel, go to certain places as for sightseeing).

Exemple 3 : Pour le mot uyahambelisa, le lemme est hambelis. Sa signification est obtenue en composant les significations respectives de gauche à droite, comme le montre la représentation entre parenthèses du lemme (((hamb)el)is) : 'cause to' (signification de hambel) => 'cause to travel on behalf of', 'travel towards' ou 'visit' si la signification lexicalisée est utilisée. Cela donne la paire de sens du mot zoulou (hambelis, cause to travel on behalf of/travel towards) ou (hambelis, cause to visit). Comme précédemment, cela peut ensuite être davantage développé via le Princeton WordNet en (hambelis, cause to undertake a journey or trip on behalf of) ou (hambelis, cause to go to certain places as for sightseeing).

Pour tout verbe en zoulou, nous sommes maintenant en mesure de fournir conceptuellement son couple de sens de mot en zoulou. Dans les sections suivantes, nous montrons comment cette information sémantique lexicale est obtenue et encodée de manière computationnelle dans ZulMorph en tant que LKB de base en zoulou.

## 4.2 ZulMorph

ZulMorph a été développé avec la boîte à outils à états finis Xerox (Beesley et Karttunen 2003) et a également été compilé avec succès avec Foma (Hulden 2009), une boîte à outils à états finis libre et open source. Les deux problèmes centraux de la morphologie, à savoir la morphotactique (règles de séquencement des morphèmes) et les règles d'alternance morphophonologique (règles de changements d'orthographe et de son) sont modélisés de manière computationnelle et implémentés sous forme de transducteurs à états finis, qui sont ensuite composés pour former un seul transducteur, constituant l'analyseur morphologique. Pour la modélisation de la morphotactique, le langage de programmation lexc avec ses classes de continuation en cascade de lexiques de morphèmes (Beesley et Karttunen 2003: 210) est fourni et pour les règles d'alternances, xfst, un langage pour l'utilisation du calcul des états finis de Xerox, est utilisé 11.

Il est bien connu que la couverture d'un analyseur morphologique à états finis tel que ZulMorph est déterminée par (i) la modélisation précise et complète de la structure morphologique de la langue, et (ii) l'exhaustivité des lexiques de radicaux nominaux et de racines verbales. Seuls les mots zoulous valides, dont les radicaux nominaux ou les racines verbales sont présents dans les lexiques respectifs, peuvent être analysés correctement. Pour qu'un tel analyseur morphologique soit d'une utilité maximale, ces lexiques de radicaux et de racines doivent être maintenus et étendus à mesure que de nouveaux mots entrent dans la langue. Cela reste un travail en cours.

En principe, les classes de continuation en cascade des lexiques de morphèmes modélisent le remplissage des emplacements dans la structure morphologique du verbe. Cependant, les emplacements qui nous intéressent ici sont ceux de la racine verbale et de ses extensions, puisque ensemble celles-ci constituent le lemme. Alors que l'ordre des préfixes verbaux est fixe (cf. Poulos et Msimang 1998 : 305), ce n'est pas le cas pour les extensions. Il n'y a pas d'ordre ou de nombre fixe puisque ceux-ci sont déterminés sémantiquement. En effet, comme nous l’avons vu dans la section 2, les différentes extensions verbales ne sont pas compatibles avec toutes les racines verbales, et il n’y a pas de règles strictes qui déterminent les combinaisons possibles, c’est-à-dire les racines avec les extensions, ainsi que les extensions entre elles. Des informations complètes sur ces combinaisons ne sont pas disponibles - même les dictionnaires papier ne fournissent pas d'informations complètes sur les combinaisons et les séquences pour toutes les racines des verbes. L'inclusion de telles informations "idiosyncratiques" sur les racines verbales et leurs extensions (sémantiquement) valides dans ZulMorph souligne davantage son rôle en tant que l'un des modèles computationnels les plus complets à ce jour de la morphologie zouloue.

## 4.3 Modélisation du lemme du verbe zoulou

Avant d'expliquer la modélisation computationnelle du lemme du verbe zoulou, nous revenons aux défis morphologiques de la section 3.1 et à la façon dont nous les abordons. Le défi (a) concerne l'ambiguïté commune du langage humain pour laquelle il n'existe pas de véritable solution, sauf à la traiter par le biais d'une désambiguïsation sémantique basée sur le contexte à un stade ultérieur du traitement - au niveau morphologique, une telle surgénération limitée se produira donc. Le défi (b) est non basé sur des règles et est relevé en concevant manuellement l'analyseur pour modéliser avec précision tous les cas individuels connus.

Le défi (c) est étroitement lié à l'aspect (i) de la section 4.1 et constitue le cœur de la présente section. Dans la modélisation des verbes et de leurs lemmes en ZulMorph, nous prévoyons différentes possibilités: une racine de base connue sans extensions, une racine de base connue avec sa (ses) propre(s) séquence(s) d'extensions attestée(s) et une racine de base connue avec une séquence d'extensions non encore attestée (c'est-à-dire nouvelle). Les verbes basés sur des racines de base qui ne sont pas incluses dans ZulMorph ne seront pas analysés. Comme nous le verrons dans cette section, la distinction entre la morphologie et le lexique des racines devient quelque peu floue dans le cas du verbe zoulou et de ses extensions en ce sens que les séquences d'extensions attestées de toute racine verbale de base spécifique doivent être marquées sur la racine de base pertinente et devenir ainsi partie du « lexique ».

Afin de décrire la modélisation du lemme du verbe zoulou et sa signification, nous expliquons brièvement la notion de lexique dans lexc, ainsi que l'utilisation technique des diacritiques dits de drapeau dans la boîte à outils Xerox et dans Foma. Nous montrons comment ils sont utilisés pour enregistrer des informations sur le lemme du verbe dans lexc.

## 4.3.1 Le lexique des racines verbales, les séquences d'extension et les diacritiques de drapeau

Afin de garder les explications courtes, un exemple est utilisé au lieu d'essayer d'expliquer les détails techniques dans un cadre plus général. L'exemple de script lexc pour la racine -hambis est donné en Annexe A. Comme fragment de code à des fins explicatives, il ne montre pas, par exemple, comment les préfixes verbaux sont modélisés. Il se compose grosso modo de quatre sections: le préambule dans lequel certains symboles dits multicaractères sont déclarés, le lexique des racines verbales qui contient typiquement des milliers de racines, mais pour l'exemple ne contient que l'entrée -hamb-, la modélisation des extensions verbales et enfin le lexique des morphèmes contenant le terminatif verbal -a. Chaque section est brièvement discutée.

Dans le préambule, deux balises, [ATT] et [NEW], sont déclarées pour distinguer entre les séquences d'extension attestées pour -hamb- et celles éventuellement nouvellement découvertes dans la sortie produite par ZulMorph, ainsi qu'un certain nombre de diacritiques dits flag 12 qui sont utilisés pour marquer les séquences d'extension attestées de toute racine verbale particulière dans le lexique de la racine verbale (LEXICON VRoot) dans la deuxième section. Ce lexique contient diverses entrées pour le verbe racine -hambeach annoté d'un diacritique drapeau P qui encode la séquence d'extension spécifique attestée. Il montre également la classe de continuation suivante (Lexicon VExt) contenant le lexique de morphèmes à partir duquel le morphème suivant dans le verbe d'entrée doit être apparié. La troisième section montre les lexiques des morphèmes suivants (extensions) qui peuvent suivre la racine du verbe de base conformément à la structure du verbe. Comme mentionné précédemment, nous distinguons entre la racine de base sans extensions, les extensions attestées et les nouvelles extensions. Ceci est modélisé par LEXICON VExt et ses classes de continuation VerbTerm, VExtAttested et VExtNew. Dans le lexique VExtAttested, le diacritique flag R est utilisé pour associer précisément la séquence d'extension attestée qui a été marquée par le diacritique flag P correspondant dans l'entrée du lexique de la racine verbale. Le lexique VExtNew et le lexique cyclique VExtNew2 modélisent toute nouvelle séquence d'extension de longueur arbitraire. La quatrième section montre la dernière classe de continuation, LEXICON VerbTerm, qui modélise le morphème terminatif final du verbe, ici -a, suivi de # pour indiquer qu'aucun autre morphème (d'entrée) ne peut suivre.

Bien que les séquences d'extension attestées soient précises et correctes, la modélisation cyclique de la reconnaissance de nouvelles séquences non encore attestées peut entraîner une surgénération en ce sens que toute séquence arbitraire (finie) d'extensions, même des séquences qui ne sont pas sémantiquement plausibles, sera reconnue. Cette implémentation est spécifiquement utile pour l'extraction de nouvelles séquences d'extension à partir d'un corpus, avec la compréhension que toute nouvelle séquence sera soumise à une élicitation humaine avant son inclusion dans ZulMorph en tant que séquence attestée.

## 4.3.2 Couverture

À titre d'exemple, la racine du verbe -hambin de l'annexe A possède huit séquences d'extension différentes. En ZulMorph -hambhas onze séquences attestées: -w-, -ek-, -el-, -is-, -isis-, -elw-, -elel-, -elan-, -isw-, -isel- et -isan-.

ZulMorph contient 8 031 racines de base et 28 477 racines de verbe (étendues) avec des séquences d'extension attestées, portant le nombre d'entrées dans le lexique de racines de verbe de ZulMorph à environ 36 000. À partir des nombreuses données recueillies à partir des dictionnaires papier, des manuels de grammaire et d'autres ressources papier disponibles, 113 séquences d'extension différentes ont été identifiées, les 20 premières séquences les plus fréquentes (voir l'annexe B) représentant plus de 97 % de toutes les extensions attestées. Des statistiques sur le nombre d'extensions par racine verbale de base sont fournies à l'annexe C. Nous notons que 22 d'entre elles permettent entre 20 et 30 combinaisons d'une ou plusieurs extensions verbales. Le nombre de mots-vedettes lexicalisés, tels qu'ils ont été enregistrés par Doke et Vilakazi (1964), est indiqué entre parenthèses. Par exemple, la racine de verbe de base dans ZulMorph avec le plus grand nombre d'extensions, à savoir 30, est -fan- ('ressembler'). La racine de base -bon- ("voir") a 28 séquences d'extension. De plus, ZulMorph contient 6 153 racines de verbe de base qui ont au moins une extension attestée et 1 878 qui n'ont pas d'extensions attestées. En Annexe D, nous listons les racines de verbe de base qui ont les séquences d'extension attestées les plus longues, telles qu'enregistrées dans ZulMorph, par exemple :

p14-01.png

La couverture étendue de la morphologie zouloue et de ses racines verbales, basiques et étendues, dans ZulMorph fournit la base pour la LKB de la section suivante.

## 5. Conception manuelle d'un LKB de base pour le zoulou

Concevoir manuellement un LKB de base pour le zoulou consiste en une utilisation systématique et complète des connaissances d'experts qui ont été publiées et mises à disposition pour le zoulou. Trois types d'informations doivent être encodés — premièrement la morphologie, deuxièmement les lemmes zoulous et troisièmement leurs significations. Puisque ZulMorph est un modèle précis de la morphologie zouloue et que sa couverture complète des lemmes de verbes zoulous a été abordée dans la section précédente, nous portons maintenant notre attention sur l'acquisition et l'inclusion de leurs significations en utilisant une approche dite basée sur les connaissances d'experts, comme déjà évoqué dans la Section 4.1 (ii)–(iv). Plus spécifiquement, une signification sous la forme d'une traduction équivalente en anglais est attribuée à chaque racine verbale et à ses extensions. Bien que nous nous concentrions principalement sur le sens prévisible en tant que première étape, le sens lexicalisé est également pris en compte.

## 5.1 Représenter la signification du lemme

La première étape pour ajouter du sens à chaque racine de verbe de base dans ZulMorph est d’inclure la traduction anglaise équivalente à chaque racine de verbe de base dans le lexique VRoot et le sens prévisible de chaque extension dans les lexiques Attested, VExtNew et VExtNew2. Par exemple, les fragments de code Les paires de sens des mots respectifs sont (hambel, travel for/travel towards) et (hambelisan, cause to travel for/towards each other). Notez la signification composite dans cette dernière paire.

p14-02.png

p15-01.png

En ajoutant des significations de base aux 8 031 racines de verbes de base et en incluant les significations prévisibles des diverses extensions (7 au total), nous sommes en mesure de fournir non seulement une première approximation de la signification de chacune des ~36 000 entrées du lexique des racines de verbes, mais aussi de produire des paires de sens de mots pour tous les verbes zoulous qui sont basés sur ces racines de base. En gardant à l'esprit que le vaste Princeton WordNet pour l'anglais contient 11 529 verbes, la couverture de ZulMorph de la sémantique des racines verbales étendues du zoulou est significative et peut déjà être utilisée dans des applications, comme mentionné dans la section 1.

L'ajout de sens lexicalisé est la partie la plus intensive en ressources pour doter les analyses de verbes ZulMorph d'une sémantique lexicale précise, car il doit être ajouté manuellement pour chaque racine de verbe individuellement. Pour chaque racine de verbe de base et une séquence d'extensions particulière pour laquelle un sens lexicalisé est disponible, le sens de la racine de base est remplacé par le sens lexical de la racine étendue, tandis que le sens de l'extension qui a causé la lexicalisation n'est plus explicite. La balise [LEX] montre que la lexicalisation a eu lieu. Comme auparavant, les sens prévisibles de toute extension ultérieure, s'ils sont présents, sont toujours indiqués. A titre d'exemple, nous considérons la racine étendue -hambel-, qui a aussi le sens lexicalisé de «visite». Par conséquent, l'entrée du lexique de la racine verbale est la suivante :

p15-02.png

Le couple de sens de mot résultant est (hambel, visit).

En résumé, en annotant chaque entrée du lexique de racines verbales avec sa signification (soit prévisible, soit lexicalisée) et en fournissant les significations des 113 séquences d'extension, l'analyse morphologique de tout verbe zoulou contiendra suffisamment d'informations sémantiques pour soutenir une notion de base de liaison sémantique ou d'interopérabilité — une possibilité qui n'existait pas auparavant.

## 6. Amélioration de la LKB zouloue grâce à une approche fondée sur le corpus

Améliorer et mettre à jour un LKB électronique pour le maintenir à jour et maximiser son utilité, spécifiquement pour une langue sous-dotée comme le zoulou, est essentiel pour sa présence numérique (web), comme discuté dans la Section 1. Ayant exploité les ressources papier disponibles telles que les dictionnaires, les manuels de grammaire, les listes de mots et les terminologies, etc., l'étape suivante évidente est de "miner" les corpus linguistiques électroniquement disponibles pour de nouvelles informations lexicales à ajouter à ZulMorph. De telles informations lexicales incluent de nouvelles racines verbales, de nouvelles séquences d'extension, et de nouvelles significations lexicalisées (encore non enregistrées) de racines étendues telles qu'elles apparaissent dans l'usage authentique de la langue. Dans ce but, nous proposons dans cette section une approche semi-automatisée basée sur le corpus pour l'extraction de nouvelles informations lexicales sur les verbes.

À titre d'exemple, le SAC (versions parallèles en anglais et en zoulou) qui a été aligné au niveau des phrases est utilisé. Il a été choisi pour quatre raisons principales : premièrement, il est accessible au public dans toutes les langues officielles de l'Afrique du Sud; deuxièmement, on suppose qu'il a fait l'objet d'une assurance qualité professionnelle; troisièmement, il est par nature bien structuré et se prête à un alignement précis des phrases; et quatrièmement, il utilise un langage formel contemporain. L'idée est que ce processus devrait être poursuivi à mesure que de nouveaux corpus parallèles deviennent disponibles en temps voulu.

L'extraction d'informations lexicales bilingues à partir de bitextes 14 a une longue tradition. Tiedemann (2011) donne un aperçu des techniques qui peuvent être appliquées à cette fin. Bien qu'il se concentre sur les approches statistiques de l'alignement des mots, il discute également brièvement d'un certain nombre de techniques non statistiques pour l'extraction du lexique à partir de bitextes (Tiedemann 2011: 100-102). Alors que l'alignement automatique des mots "est tout simplement trop bruyant pour être utile pour des recherches qualitatives", ces techniques non statistiques "se concentrent sur l'extraction d'équivalents de traduction fiables", en mettant généralement l'accent sur les liens de haute précision entre les mots et les unités multi-mots.

L'approche que nous suivons dans cet article peut également être considérée comme une technique non statistique visant une haute précision.

Les nouvelles racines de verbes de base entraînent des échecs d'analyse morphologique. Grâce à l'élicitation humaine et en considérant individuellement ces échecs, de nouvelles racines de base sont identifiées et ajoutées à ZulMorph, ainsi que leurs équivalents de traduction en anglais. Alternativement, nous pourrions appliquer la variante guesser de ZulMorph aux échecs et ainsi obtenir de nouveaux candidats de racines verbales. Ceux-ci doivent également être soumis à un examen linguistique humain avant de les ajouter à ZulMorph. L'apparition d'une nouvelle séquence d'extension est étiquetée dans les analyses morphologiques d'un verbe comme [NEW]. Une telle séquence est ensuite vérifiée manuellement et ajoutée à ZulMorph, comme indiqué dans la section 5. Pour les séquences attestées supplémentaires pour des racines de verbes de base spécifiques, la même procédure est fondamentalement suivie.

Pour l'extraction de nouvelles significations (lexicalisées) et de racines (étendues) telles qu'elles se produisent dans l'usage linguistique authentique, nous utilisons des bitextes - c'est ici que le corpus parallèle aligné sur la phrase joue un rôle central. Pour chaque phrase, nous pouvons procéder comme suit :

2. Effectuer une analyse morphologique de la phrase en zoulou, en utilisant ZulMorph.

3. Isoler les verbes dans la phrase anglaise à l'aide des étiquettes POS, et les racines verbales et leurs extensions dans la phrase zouloue à l'aide des étiquettes d'analyse morphologique pour la racine verbale et son extension verbale, et aligner ces éléments (les étiquettes POS et les étiquettes morphologiques). Cela relie directement le lemme anglais, c’est-à-dire le nouveau sens (lexicalisé), qui est notre équivalent de traduction pour la nouvelle paire de sens du mot zoulou, et la racine du verbe zoulou (étendue), le lemme zoulou dans notre nouvelle paire de sens du mot.

4.Ajoutez les informations à ZulMorph afin qu'il inclue la nouvelle paire de sens de mot zoulou.

Dans ce processus semi-automatisé, les étapes 1 et 2 sont automatisées, tandis que les étapes 3 et 4 nécessitent encore une intervention manuelle.

Des exemples spécifiques qui ont été extraits de cette façon sont présentés dans les tableaux 2 à 6 17.

Dans le tableau 2, nous démontrons comment une nouvelle signification lexicalisée « impart » a été détectée pour -dlulis- dans le processus d'alignement des verbes. Dans la phrase <s103> 18, le verbe anglais 'impart' se lie à la racine verbale zouloue étendue -dlulis-, formant un nouvel ajout lexicalisé à ceux déjà listés pour -dlulisa dans le ZED (1964: 162), à savoir 'cause to pass; carry past, send past …'. L'alignement du verbe entre un nouveau sens lexicalisé 'impart' et le lemme zoulou dlulis résulte donc dans la nouvelle paire de sens du mot (dlulis, impart).

p17-01.png

Tableau 2: Nouvelle lexicalisation du lemme zoulou dlulis

Le tableau 3 démontre l'alignement du verbe entre la nouvelle signification lexicalisée 'limit' et le lemme zoulou nciphis pour former une nouvelle paire de sens de mot (nciphis, limit). Le verbe anglais 'limit' dans la phrase <s286> se relie à la racine verbale zouloue étendue -nciphis- et produit un nouveau supplément lexicalisé à ceux déjà listés pour -nciphisa dans le ZED (1964: 532): 'diminuer; rendre petit, moins; minimiser'.

p18-01.png

Tableau 3 : Nouvelle lexicalisation du lemme zoulou nciphis

L'alignement verbal entre le nouveau sens lexicalisé « register » et la racine verbale étendue zouloue -bhalis- est présenté dans le Tableau 4. Une nouvelle paire de sens de mot (bhalis, register) est créée pour une éventuelle inclusion dans les dictionnaires (par exemple, ZED et isiZulu.net) où -bhalisa n'a pas encore été répertorié comme mot-vedette. Il convient toutefois de noter que le SZD (1969 : 309) répertorie -bhalisa comme mot-vedette avec le sens « put name on waiting list », tandis que l'OZSD (2010 : 18) répertorie en effet -bhalisa avec le sens « register ».

p18-02.png

Tableau 4 : Nouvelle lexicalisation du lemme zoulou bhalis

Dans le tableau 5, il devient clair comment une nouvelle signification lexicalisée 'affirm' a été identifiée pour le lemme zoulou qinisekis dans le processus d'alignement des verbes. Dans la phrase <s51>, le verbe anglais 'affirm' s'associe avec la racine verbale zoulou étendue -qinisekis-, formant un nouvel ajout lexicalisé à ceux déjà listés pour -qinisekisa dans l'OZSD (2010: 198): 's'assurer; s'assurer de'. L'alignement des verbes entre une nouvelle signification lexicalisée « affirm » et le lemme zoulou qinisekis donne donc lieu à la nouvelle paire de sens de mot (qinisekis, affirm), qui pourrait également être éligible pour une inclusion dans un dictionnaire tel que le ZED, où -qinisekisa n'a pas encore été répertorié comme mot-vedette. La même procédure s'applique à l'occurrence de la racine verbale zoulou étendue -qinisekis telle qu'elle se produit dans <s45> et <s157> respectivement, aboutissant à deux autres nouvelles paires de sens de mot (qinisekis, ensure) et (qinisekis, secure).

p19-01.png

Tableau 5: Nouvelle lexicalisation du lemme zoulou qinisekis

L'exemple du tableau 6 reflète l'alignement du verbe entre la nouvelle signification lexicalisée « refer back » et le lemme zoulou buyisel, ce qui donne naissance à une nouvelle paire de sens de mot (buyisel, refer back). Le verbe anglais'refer' avec son RB (adverbe) 'back' dans la phrase <s364> se relie à la racine verbale zouloue étendue -buyiseland et produit un nouveau supplément lexicalisé à ceux déjà listés pour -buyisela dans le ZED (1964: 96), à savoir'restore to; return to … make amends to; replace for or by … retaliate … fill up again (as river)'. Il en va de même pour l'OZSD (2010: 22) où -buyisela est listé avec les significations "return to; return to ... restore (to)". Un autre exemple qui confirme cette nouvelle paire de sens du mot se produit dans <s766> du SAC, à savoir:

… referring a Bill back to the National Assembly …

… ukubuyisela uMthethosivivinywa emuva ePhalamende …

p20-01.png

Tableau 6: Nouvelle lexicalisation du lemme zoulou buyisel

Enfin, la discussion sur la façon dont le bitexte choisi et le processus semi-automatique ont été utilisés pour découvrir de nouvelles informations lexicales est conclue en examinant d'autres exemples dans les tableaux 7 (nouvelle racine), 8 (nouvelles séquences d'extension) et 9 (nouvelles lexicalisations).

p20-02.png

Tableau 7: Nouvelle racine -chibiyeliidentifiée à partir du corpus bilingue parallèle SAC

p20-03.png

p21-01.png

Tableau 8a : Nouvelle séquence d'extension -is-an-for -xoxidentifiée à partir d'un corpus bilingue SAC parallèle

p21-02.png

Tableau 8b: Nouvelle séquence d'extension -ek-el-w- pour -hlinzidentifiée à partir du corpus bilingue de la SAC

p21-03.png

Tableau 9a: Nouvelles lexicalisations de -shicilelidentifiées à partir du corpus bilingue parallèle de la SAC

p22-01.png

Tableau 9b: Nouvelle lexicalisation des khankas identifiés à partir du corpus bilingue parallèle de la SAC

## 7. Conclusion et travaux futurs

Nous avons montré comment ZulMorph, un analyseur morphologique à états finis complet et artisanal pour le zoulou, et un petit corpus parallèle anglais-zoulou disponible électroniquement, à savoir la Constitution sud-africaine (SAC), qui est un document officiel de la plus haute importance, traduit dans toutes les langues officielles, peuvent enrichir la sémantique lexicale du zoulou en utilisant l'anglais comme langue pivot.

Bien que notre approche visant à améliorer ZulMorph pour produire des paires de sens de mots zoulous s'applique à toutes les catégories de mots, notre attention s'est portée sur le verbe, la catégorie de mots la plus complexe sur le plan morphologique en zoulou. Cette complexité provient principalement de (séquences de) extensions de verbes qui sont suffixées à la racine verbale de base pour produire des significations de verbes modifiées ou nouvelles. Nous avons noté que bien qu'un analyseur morphologique puisse fournir des analyses morphologiques précises des constructions verbales zouloues, ces analyses n'offrent pas beaucoup d'informations en termes de sens du verbe. Cela constitue un obstacle majeur à la compréhension computationnelle de ce qu'un verbe zoulou signifie, et donc également aux applications telles que, par exemple, l'extraction d'information à partir de texte zoulou, les systèmes de questions-réponses en et à partir de zoulou, la traduction automatique entre le zoulou et toute autre langue et la génération de langage naturel en zoulou. Dans cet article, nous avons présenté un LKB zoulou qui utilise l'anglais, une langue bien dotée en ressources, comme langue pivot pour relever ce défi.

Il est important de noter que pour une langue comme le zoulou (complexe sur le plan morphologique et sous-dotée en ressources), les approches statistiques et d'apprentissage automatique n'ont pas encore donné de résultats suffisamment précis pour les applications mentionnées ci-dessus. Les expériences récentes ont montré que la construction des corpus électroniques de haute qualité et suffisamment grands nécessaires pour le zoulou s'est avérée plus difficile et coûteuse que la création manuelle de ZulMorph. Cela ressort clairement du fait que ZulMorph existe réellement alors qu’aucune approche statistique axée sur le corpus de la morphologie computationnelle (verbale) du zoulou n’a, à ce jour, donné des résultats comparables à ceux de ZulMorph. Selon nous, la LKB zouloue dont nous avons rendu compte dans cet article a le potentiel de servir de composante importante et novatrice dans les futurs systèmes hybrides (combinaisons robustes d'approches manuelles, à base de règles, statistiques et d'apprentissage automatique pilotées par les données) pour la sémantique lexicale du zoulou.

Notre principale contribution est double :

l'amélioration de ZulMorph pour constituer une grande LKB de base pour le zoulou qui, pour n'importe quel verbe d'entrée, produit une paire de sens de mot composée du lemme zoulou du verbe (ici la racine étendue) et de sa signification (ici son équivalent de traduction en anglais). La signification est composée computationnellement de la signification de la racine et de la signification prévisible de ses extensions verbales;

une approche semi-automatisée basée sur un corpus proposée dans laquelle des outils TAL existants, à savoir TreeTagger et ZulMorph, ainsi qu’un bitexte sous la forme du corpus parallèle anglais-zoulou aligné sur les phrases et disponible électroniquement, sont utilisés pour exposer de nouvelles racines de verbes, de nouvelles séquences d’extension et de nouvelles lexicalisations de verbes existants et de leurs extensions en vue de leur ajout à la LKB zouloue.

Les travaux futurs pourraient inclure l'augmentation de l'automatisation du processus tout en étendant le processus à d'autres catégories de mots pour offrir un LKB zoulou plus complet. Nous envisageons également d'utiliser d'autres corpus parallèles anglais-zoulous dans divers domaines à mesure qu'ils deviennent disponibles pour étendre ZulMorph et le LKB zoulou, et éventuellement d'expérimenter l'utilisation du LKB zoulou dans certaines des applications mentionnées. À plus long terme, nous pourrions envisager de développer des LKB pour d'autres langues pour lesquelles des analyseurs morphologiques à états finis sont disponibles.

## Notes de fin

1. La forme canonique ou dite de citation d'une forme de mot de surface. Par exemple, write est le lemme des formes superficielles writes, wrote et written (cf. section 3).

2. Voir, par exemple, Gurevych et al. (2016 : 1)

3. La lexicalisation est également discutée en détail dans les sections suivantes.

4. Pour des raisons de commodité, une racine de verbe suivie d'une ou plusieurs extensions est appelée une racine étendue dans cet article.

5. Cf. aussi De Schryver (2010 : 178).

6. Un mot est considéré comme une forme de surface d'un mot telle qu'elle apparaît dans une phrase ou un énoncé ; un lemme est une forme grammaticale spécifique d'un mot, souvent également appelée forme de citation ou forme de base canonique ; la lemmatisation est le processus de mise en correspondance d'un mot avec un lemme ; le sens est la dénotation, le référent ou l'idée associée à un mot ; et un équivalent de traduction est un mot ou une expression correspondant dans une autre langue (voir, par exemple, Jurafsky et Martin 2009 : 645 ; Gurevych et al. 2016 : 1).

7. Princeton University "About WordNet." WordNet. Princeton University. 2010. <http:// wordnet. princeton.edu>

8. En anglais, la forme de base canonique du verbe (travel, travels, travelling, travelled) est 'travel'.

9. Bien que nous utilisions systématiquement le tiret (-) pour indiquer les limites des morphèmes, nous considérons le lemme comme une entité qui peut se tenir toute seule dans le contexte d'une paire de sens de mot et, par conséquent, la notion de limite des morphèmes n'est pas importante et n'est donc pas indiquée.

10. Une discussion de telles applications dépasse le cadre de cet article.

11. L'explication détaillée des langages lexc et xfst dépasse le cadre de l'article. Le lecteur intéressé est renvoyé à Beesley et Karttunen (2003).

12. Les diacritiques à drapeau offrent une approche légère pour les opérations d'attribution et d'unification de caractéristiques, afin d'améliorer l'exactitude de la modélisation et l'efficacité en temps d'exécution. Les utilisations spécifiques consistent à imposer des dépendances séparées et à marquer un comportement morphotaxique idiosyncratique (voir Beesley et Karttunen, 2002, pour une exposition complète). Dans lexc et xfst, les diacritiques à drapeau sont des symboles multicaractères avec une orthographe distinctive : @operator.feature.value@ et @operator.feature@ où les opérateurs sont P (réinitialisation positive), N (réinitialisation négative), R (test d'exigence), D (test d'interdiction), C (effacement de la caractéristique) et U (test d'unification). Les caractéristiques et les valeurs sont spécifiées par l'utilisateur. Dans ZulMorph, les diacritiques de drapeau sont utilisés de manière extensive pour, entre autres, modéliser le système de classe nominale zoulou (Bosch et Pretorius 2002 ; Pretorius et Bosch 2003), les dépendances à longue distance (Pretorius et Bosch 2008), les informations de catégorie grammaticale et une grande variété d'autres contraintes morphotactiques qui s'appliquent en zoulou. Dans cet article, l'accent est mis sur leur utilisation pour annoter chaque racine de verbe de base avec ses séquences d'extension valides et attestées.

13. Les marqueurs morphologiques, placés entre [ et ], sont énumérés à l'appendice E.

14. Le terme bitexte désignait à l’origine « des documents accompagnés de leurs traductions dans d’autres langues pour être utilisés dans les études de traduction. Depuis lors, les bitextes ont attiré beaucoup d’intérêt dans une communauté plus large avec de nombreuses autres applications en tête. Par conséquent, il est maintenant courant de laisser le terme bitexte se référer à un éventail plus large de ressources parallèles, pas seulement les documents originaux et leurs traductions directes. … Une caractéristique importante d’un bitexte est la propriété qu’il existe une sorte de correspondance entre les deux textes couplés ensemble, par exemple, l’équivalence de traduction » (Tiedemann 2011: 1).

15. http://www.cis.uni-muenchen.de/~schmid/tools/TreeTagger/

16. Terminologie TreeTagger

17. Les balises POS anglaises sont disponibles à l'adresse http://www.cis.uni-muenchen.de/~schmid/tools/TreeTagger/data/Penn-Treebank-Tagset.pdf et les balises zouloues sont fournies à l'appendice E.

18. Par exemple, le numéro <s103> renvoie à la phrase 103 du bitexte.

19. Le nombre entre crochets après la racine indique le nombre de mots-vedettes lexicalisés, tels qu'ils ont été enregistrés par Doke et Vilakazi (1964).

20. Les numéros de classe sont ajoutés aux balises sous la forme [c], où c est le numéro de classe. Par exemple, [BPre][5] désigne le préfixe de base de la classe 5.

## Notes

1 Effectuez l'étiquetage morpho-syntaxique (POS) de la phrase anglaise. À cette fin, nous avons utilisé TreeTagger 15.

## Références

Dictionaries and Corpora ISZ = Mbatha, M.O. (Ed.). 2006. Isichazamazwi SesiZulu. Pietermaritzburg: New Dawn Publishers.

OZSD = De Schryver, G.-M. (Ed.). 2010. Oxford Bilingual School Dictionary: Zulu and English / Isichazamazwi Sesikole Esinezilimi Ezimbili: IsiZulu NesiNgisi. Cape Town: Oxford University Press Southern Africa.

SAC = South African Constitution. Available at: http://www.justice.gov.za/legislation/constitution/SAConstitution-web-eng.pdf and http://www.constitutionalcourt.org.za/site/theconstitution/thetext.htm.

SZD = Dent, G.R. and C.L.S. Nyembezi. 1969. Scholar's Zulu Dictionary. Pietermaritzburg: Shuter & Shooter.

ZED = Doke, C.M. and B.W. Vilakazi. 1964. Zulu–English Dictionary. Second Edition. Johannesburg: Witwatersrand University Press. isiZulu.net. http: //isizulu.net Other literature

Beesley, K.R. and L. Karttunen. 2003. Finite State Morphology. Stanford: CSLI Publications.

Bosch, S.E. and L. Pretorius. 2002. The Significance of Computational Morphological Analysis for Zulu Lexicography. South African Journal of African Languages 22(1): 11-20.

Bosch, S.E. and L. Pretorius. 2006. A Finite-state Approach to Linguistic Constraints in Zulu Morphological Analysis. Studia Orientalia 103: 205-227.

Chabata, E. 1998. Using the Predictability Criterion for Selecting Extended Verbs for Shona Dictionaries. Lexikos 8: 140-153.

De Schryver, G.-M. 2010. Revolutionizing Bantu Lexicography — A Zulu Case Study. Lexikos 20: 161-201.

Doke, C.M. 1973. Textbook of Zulu Grammar. Sixth Edition. Cape Town/Johannesburg: Longman Southern Africa.

Faruqui, M. 2016. Diverse Context for Learning Word Representations. Ph.D. Thesis. Pittsburgh, PA: Language Technologies Institute, School of Computer Science, Carnegie Mellon University.

Gurevych, I., J. Eckle-Kohler and M. Matuschek. 2016. Linked Lexical Knowledge Bases: Foundations and Applications. Synthesis Lectures on Human Language Technologies. Morgan & Claypool.

Hulden, M. 2009. Foma: A Finite-state Compiler and Library. Proceedings of the EACL 2009, Demonstrations Session: 29-32, Athens: Association for Computational Linguistics.

Jurafsky, D. and J.H. Martin. 2009. Speech and Language Processing. Second Edition. New Jersey, USA: Pearson Education.

Kosch, I.M. 2006. Topics in Morphology in the African Language Context. Pretoria: Unisa Press.

Lazaridou, A., M. Marelli, R. Zamparelli and M. Baroni. 2013. Compositionally Derived Representations of Morphologically Complex Words in Distributional Semantics. Proceedings of the 51st Annual Meeting of the Association for Computational Linguistics, Sofia, Bulgaria, August 4–9 2013: 1517-1526. Association for Computational Linguistics.

Paradis, C. 2012. Lexical Semantics.

Chapelle, C.A. (Ed.). 2012. The Encyclopedia of Applied Linguistics: 3357-3356. Oxford: Wiley-Blackwell.

Poulos, G. and C.T. Msimang. 1998. A Linguistic Analysis of Zulu. Cape Town: Via Afrika.

Pretorius, L. and S.E. Bosch. 2003. Finite-State Computational Morphology: An Analyzer Prototype for Zulu. Machine Translation. Special Issue on Finite-state Language Resources and Language Processing 18: 195-216.

Pretorius, L. and S. Bosch. 2008. Containing Overgeneration in Zulu Computational Morphology. Southern African Linguistics and Applied Language Studies 26(2): 209-216.

Tiedemann, J. 2011. Bitext Alignment. Synthesis Lectures on Human Language Technologies, May 2011 (doi: 10.2200/S00367ED1V01Y201106HLT014).

Van Eeden, B.I.C. 1956. Zoeloe-grammatika. Stellenbosch/Grahamstown: Die Universiteitsuitgewers en -Boekhandelaars.

Wilkes, A. 1971. Agtervoegsels van die werkwoord in Zulu. Unpublished Doctoral Thesis. Johannesburg: Rand Afrikaans University.

Addendum

## Annexe A: Exemple de script lexc pour la racine verbale -hamb-'marcher, voyager'

p27-01.png

Annexe B : Nombre et fréquence des séquences d'extension dans les 28 477 entrées lexicales de ZulMorph

p28-01.png

Appendice C : Racines de verbes de base avec le plus de séquences d'extension

p29-01.png

Appendice D : Racines de verbes de base avec les séquences d'extension les plus longues

p30-01.png

Appendice E : ensemble d'étiquettes de morphèmes ZulMorph (seules les étiquettes qui apparaissent dans les exemples sont fournies)

p31-01.png
