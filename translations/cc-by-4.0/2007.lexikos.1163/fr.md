> Machine translation (fr) of "Compiling a Corpus-based Dictionary Grammar: An Example for Northern Sotho" by Gilles-Maurice de Schryver, Elsabé Taljard, https://lexikos.journals.ac.za/pub/article/view/1163, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Compilation d’une grammaire de dictionnaire basée sur un corpus : un exemple pour le sotho du Nord

Gilles-Maurice de Schryver, Elsabé Taljard

**Affiliations**  
Gilles-Maurice de Schryver, Department of African Languages and Cultures, Ghent University, Ghent, Belgium; Xhosa Department, University of  
the Western Cape, Bellville, Republic of South Africa; and TshwaneDJe HLT,  
Pretoria, Republic of South Africa (),  
and  
Elsabé Taljard, Department of African Languages, University of Pretoria,  
Pretoria, Republic of South Africa ()

## Résumé

Dans cet article, il est montré comment une grammaire de dictionnaire basée sur un corpus peut être compilée - c'est-à-dire une mini-grammaire entièrement basée sur des données de corpus et spécifiquement écrite pour être utilisée et intégrée à un dictionnaire. Un tel effort est, à notre connaissance, une première mondiale. Nous illustrons notre approche avec une mini-grammaire du sotho du Nord, destinée à être incluse dans un dictionnaire sotho du Nord–anglais.

## Mots-clés

LEXICOGRAPHIE, DICTIONNAIRE, CORPUS, FRÉQUENCE, MATIÈRE INTERMÉDIAIRE, GRAMMAIRE DU DICTIONNAIRE, SESOTHO SA LEBOA (NORD)

Samenvatting: Een corpusgebaseerde woordenboekgrammatica samenstellen: een voorbeeld voor Noord-Sotho. In dit artikel wordt aangetoond hoe een corpusgebaseerde woordenboekgrammatica kan samengesteld worden — dit is, een minigrammatica die al z'n gegevens rechtstreeks uit een corpus haalt en die speciaal geschreven werd om in een woordenboek gebruikt te worden, en er ook volledig mee geïntegreerd is. Zo'n poging is, voor zover ons bekend, een wereldprimeur. We illustreren onze aanpak voor een minigrammatica van het Noord-Sotho, bedoeld om gebruikt te worden in een Noord-Sotho–Engels woordenboek.

Sleutelwoorden: LEXICOGRAFIE, WOORDENBOEK, CORPUS, FREQUENTIE, MIDDENWERK, WOORDENBOEKGRAMMATICA, NOORD-SOTHO

## 1. Utiliser des corpus au-delà de la ou des section(s) centrale(s) d'un dictionnaire

Il est maintenant largement admis que l'utilisation de corpus électroniques est devenue indispensable dans la fabrication de dictionnaires modernes, et ce à divers niveaux. Mais à combien de niveaux? Les niveaux macrostructurels et microstructurels viennent immédiatement à l'esprit, et la plupart de l'attention dans la littérature scientifique a effectivement été portée sur les aspects liés à la sélection des signes de lemmes basée sur le corpus d'une part, et à la construction des articles attachés à ces signes de lemmes basée sur le corpus d'autre part. Tout dictionnaire qui se respecte, cependant, contient beaucoup plus que 'juste' le texte central. Les bons dictionnaires comprennent également de la matière supplémentaire, invariablement répartie sur les sections avant, moyenne et arrière. Si l'on est sérieux au sujet de la lexicographie basée sur le corpus, alors les matières supplémentaires doivent également être fondées sur des données de corpus. On peut faire beaucoup en s'assurant qu'il y a une corrélation un-à-un entre les sections centrales (basées sur le corpus) et la matière supplémentaire (voir ci-dessous), mais lors de la fabrication pratique du dictionnaire, cela s'avère rapidement insuffisant.

Dans cet article, l'accent sera mis sur la création d'une grammaire de dictionnaire basée sur un corpus, exemplifiée pour le sotho du Nord. Les principes fondamentaux de la lexicographie basée sur un corpus seront brièvement passés en revue afin de poser le cadre, mais cette revue est purement incidente et le lecteur est invité à se référer à Sinclair (1987) et Corréard (2002) pour ce qui reste à ce jour les meilleures collections sur le sujet.

## 2. La lexicographie basée sur les corpus en bref

En lexicographie basée sur le corpus, l'arbitre principal lors de la création de la (initiale) macrostructure est la liste des fréquences attachées à la liste lemmatisée des candidats à l'inclusion. De toute évidence, il existe autant de politiques de lemmatisation qu’il y a d’équipes de dictionnaires qui compilent des dictionnaires, mais il reste une pratique courante de travailler et d’étiqueter les homonymes, les groupes de parties du discours, les sens (souvent structurés comme une hiérarchie) et les équivalents de traduction. À chacun de ces niveaux, les considérations de fréquence sont utilisées pour ordonner les éléments, les plus fréquents étant présentés avant les éléments moins fréquents. Dans les dictionnaires explicatifs bidirectionnels, chaque côté tire ses données de son propre corpus dédié, il faut donc faire cet exercice deux fois. Passant à la partie difficile du niveau microstructural, le processus de base consiste à dériver des significations à partir des usages observés dans les corpus interrogés. Chacun des usages est ensuite illustré par des extraits de corpus — les extraits mêmes qui ont conduit les lexicographes à diviser leurs articles en sens en premier lieu. Les combinaisons, les dérivations, les expressions idiomatiques, etc., sont toutes sélectionnées en considérant leurs fréquences d'occurrence respectives. Les fautes d'orthographe, les mauvais usages (exploitations des normes ?), et tout ce qui est frappant est également noté et trouve sa place dans le dictionnaire ; par exemple en renvoyant les formes erronées aux formes correctes, ou au moyen de l'inclusion de notes d'usage. En bref, la structure même de chaque article, même si elle est conforme à une DTD (définition de type de document) stricte et bien définie, est "inspirée" de ce que le compilateur du dictionnaire voit et distille du corpus. L'utilisation d'un corpus n'est pas un processus ponctuel, mais plutôt un processus continu. Ce processus est grandement facilité par le logiciel où le système d'écriture de dictionnaire (DWS) et le paquet de requête de corpus (CQP) sont intégrés de manière transparente (De Schryver et De Pauw 2007).

Comme il est noté dans la Section 1, en plus de la ou des macrostructure(s) et microstructure(s) d'un dictionnaire, la plupart des dictionnaires contiennent également de la matière supplémentaire. De nombreux exemples existent de dictionnaires où la matière supplémentaire a clairement été écrite de manière isolée, et si ce n'est pas à ce point extrême, au moins pas avec une intégration complète en tête. Il est classique que les descriptions des pages liminaires relatives à « How to Use Your Dictionary » contiennent des exemples qui, lorsqu'on les suit, ne mènent à rien — car les exemples mêmes utilisés pour illustrer l'usage n'ont pas été inclus dans le dictionnaire. Même un coup d'œil rapide à travers les critiques de dictionnaires révèle cela. En outre, pour les langues dont l'orthographe n'a pas encore été standardisée, il faut être particulièrement attentif à l'orthographe du matériel dans la (les) section (s) de matière supplémentaire de la même manière que dans la (les) section (s) centrale (s) - et bien sûr, il faut également respecter la cohérence au sein de toutes ces sections. Ici aussi, le recours à un corpus pendant la compilation semble judicieux.

Dans un récent projet de dictionnaire, un aspect particulièrement passionnant a été la tentative de compiler une mini-grammaire, basée, comme tous les autres aspects de ce dictionnaire, sur des données de corpus. Ce projet, ainsi que les caractéristiques de base pour la rédaction d'une mini-grammaire basée sur le corpus, sont discutés dans la section suivante.

## 3. Isolation des caractéristiques principales pour une mini-grammaire basée sur un corpus

Étant donné que le projet est toujours sous embargo, nous ne pouvons malheureusement pas révéler l'éditeur, ni donner trop de détails (commerciaux). Les publications futures dans la littérature scientifique traiteront sans aucun doute de l'image métalexicographique plus large de ce projet. Ce qui peut être révélé à ce stade sont les caractéristiques suivantes :

Dictionnaire bidirectionnel, bilingue sotho du Nord–anglais

Destiné à un groupe cible d'utilisateurs juniors bien défini, mais aussi à des utilisateurs plus avancés (étant donné qu'aucun autre dictionnaire n'est disponible pour ce marché)

La mini-grammaire basée sur le corpus fait partie de la matière intermédiaire

Très peu de pages pour la mini-grammaire, huit au total, et cela pour une version en sotho du Nord et une version en anglais (donc quatre pages chacune)

De là, il est clair que l'on doit essayer de (a) décrire le noyau absolu, et (b) s'assurer que la mini-grammaire s'intègre vraiment et se fond dans les autres sections du dictionnaire. La deuxième question est la plus facile, car elle signifie simplement qu'il faut essayer d'être aussi cohérent que possible à tout moment: les mêmes abréviations et conventions que celles utilisées dans les sections centrales doivent être employées, le métalangage doit être présenté dans la même langue que celle utilisée dans les sections centrales, tous les exemples donnés doivent également être dans le dictionnaire lui-même, etc. En ce qui concerne la première question, il semble que l'on pourrait simplement essayer d'isoler, disons, les dix caractéristiques grammaticales les plus importantes du sotho du nord, et de les présenter. En effet, et comme on le verra dans la Section 4, certains aspects de la grammaire sont fréquents, tandis que d'autres ne le sont pas, donc théoriquement, on pourrait simplement sélectionner les dix premiers en fonction des considérations de fréquence.

Des grammaires exhaustives basées sur des corpus ont été rédigées de cette manière, surtout pour l'anglais. La plus connue d'entre elles est la Grammaire Longman de l'anglais parlé et écrit (Biber et al. 1999). Contrairement à cette dernière, pour une mini-grammaire basée sur un corpus, on ne dispose pas de centaines de pages pour décrire des phénomènes très fins observés dans le corpus, et également, contrairement à cette dernière, une mini-grammaire basée sur un corpus n'est pas une description générique autonome ; elle est destinée à constituer une partie intégrante d'un produit très spécifique. Dans notre cas, cela signifie que l'on doit garder à l'esprit à la fois le produit et son utilisateur. Premièrement, le produit est un dictionnaire bilingue sotho du Nord–anglais, ce qui signifie qu'il faut également couvrir, voire « faire le pont entre », le sotho du Nord et l'anglais. Reformulée, la grammaire anglaise, si elle n’est pas au centre de la description, joue un rôle, et doit être contrastée avec le sotho du nord lorsque cela est nécessaire, et dans certains cas même prendre le devant de la scène. Deuxièmement, étant donné que l'utilisateur cible n'est pas avancé, initialement, cela signifie que les questions grammaticales compliquées doivent être décrites dans un langage aussi simple que possible, mais sans sacrifier trop d'exactitude. (Après tout, le vocabulaire spécialisé a une raison d'être.) À notre connaissance, la compilation d'une grammaire de dictionnaire basée sur le corpus, quelle que soit sa taille, n'a jamais été tentée auparavant. 1 Terra cognita. Il est bien connu que les lexicographes ont du mal à trouver « la bonne place » pour tout ce qui ne fait pas partie de la section centrale de leur dictionnaire. Les utilisateurs ne semblent tout simplement pas trouver leur chemin vers toute matière supplémentaire, et dans les dictionnaires récents pour apprenants, les compilateurs vont jusqu'à intercaler de manière aléatoire leur texte de dictionnaire avec des planches en couleur complète ou des sections de référence entières. Cependant, aucune étude n'a rapporté l'efficacité de cette approche. Néanmoins, en lexicographie bilingue, il y a trois endroits « logiques » pour présenter de la matière supplémentaire : précédant le premier côté du dictionnaire (c'est-à-dire la matière antérieure), entre les deux côtés (c'est-à-dire la matière intermédiaire) et suivant le second côté (c'est-à-dire la matière postérieure). Dans notre cas, nous avons choisi de faire de la mini-grammaire une partie de la matière centrale, qui comprend également d'autres matériaux appartenant à une soi-disant 'section d'étude'. L'éditeur est responsable de faire en sorte que cette section se démarque visuellement des sections de base du dictionnaire, mais pas à un point tel qu'elle soit facilement ignorée. Les huit pages ont été réparties comme suit: trois pages de texte en sotho du Nord et trois pages de texte en anglais, avec entre elles, deux pages pour les tableaux et les figures avec double étiquetage afin qu'ils conviennent à la fois en sotho du Nord et en anglais. Cela semblait être l'utilisation la plus économique de l'espace autorisé.

Terra incognita. Nous avons décidé de sélectionner dix sujets pour la mini-grammaire. Après vérification de la fréquence des sujets en sotho du Nord et en anglais, il a été décidé de consacrer sept sujets fréquents au sotho du Nord, deux sujets fréquents à l’anglais et un sujet non fréquent au sotho du Nord. Le groupe de sept semble évident, et est aussi ce que l'intuition aurait dicté. Compte tenu de l'intégration bilingue du matériel, le groupe de deux, qui traite d'importantes questions (anglaises) qui sont souvent source de confusion, peut également être expliqué. Le groupe singleton, qui traite d'une question qui n'est même pas couverte dans le dictionnaire, aura clairement besoin d'explications supplémentaires (voir ci-dessous, section 4.10). Les titres courts pour chacun des dix sujets sont les suivants:

Articles

Noms

Suffixes nominaux

suffixes verbaux, préfixes verbaux, verbes négatifs

Système d'accords

Adjectifs

Pronoms

Démonstratifs

Particules locatives

Ton

Les sections sur les « Articles » et les « Pronoms » traitent de la grammaire anglaise, tandis que la section sur le « Ton » n'a pas d'équivalent dans la section centrale du dictionnaire. En ce qui concerne l'ordre des dix sujets, les considérations de fréquence ont à nouveau été prises en compte. Ce qui n'est pas couvert est présenté en dernier. Peut-être de manière surprenante, le problème qui mène la liste est essentiellement un problème anglais, car il traite des articles définis et indéfinis anglais (et nous savons tous que "the" mène toute liste de fréquence lemmatisée en anglais). L'ordre Noms > Verbes > Adjectifs ne devrait pas non plus surprendre. En bref, les dix sujets ont été triés du plus important au moins important, amalgamant à la fois les fréquences Sotho du Nord et les fréquences anglaises. Dans la section suivante, la mini-grammaire elle-même sera présentée, accompagnée de commentaires explicatifs pour chacune.

## 4. Mini-grammaire basée sur un corpus pour un dictionnaire sotho du nord–anglais

## 4.0 Introduction

Le sotho du Nord appartient à une grande famille de langues, internationalement connue sous le nom de famille de langues bantoues. La plupart des langues parlées dans la moitié sud de l'Afrique appartiennent à ce groupe, et partagent donc de nombreuses caractéristiques grammaticales. Environ 4,2 millions de personnes en République d'Afrique du Sud parlent le sotho du Nord comme langue maternelle. Les principales caractéristiques du sotho du Nord sont résumées dans cette section. Notez que les tableaux et les figures aux pages X et Y accompagnent ce résumé.

La grammaire est introduite par ce paragraphe, où, dès le début, l'utilisateur du dictionnaire est alerté du fait que diverses tables et figures accompagnent le texte. Dans cette introduction, nous regardons à la fois en arrière (c'est une langue bantoue) et en avant (parlée en Afrique du Sud, par 4,2 millions de personnes).

## 4.1 Articles

n Il n'y a pas d'articles définis ou indéfinis en sotho du nord. Cela signifie qu'il n'y a pas d'équivalent pour les mots anglais 'the', 'a' ou 'an'.

Commencer une mini-grammaire du sotho du Nord par ce qui est essentiellement un point grammatical anglais peut sembler contre-productif, mais a été motivé par diverses considérations de fréquence. Non seulement "the" est le signe de lemme le plus fréquent en anglais (avec "a" en cinquième position et "an" en 33e), mais les journaux d'utilisation de dictionnaires réels impliquant une langue bantoue d'une part et l'anglais d'autre part, confirment que l'article défini "the" et l'article indéfini "a" sont parmi les éléments les plus fréquemment recherchés (cf. De Schryver et al. 2006: 76). Il est donc impératif de souligner, dès le début, que ces articles n'ont tout simplement pas d'équivalents de traduction correspondants en sotho du nord. Le signe de lemme "a" est bien sûr aussi le titre du premier article de la partie du dictionnaire de l'anglais au sotho du nord. Là, une note d'utilisation donne des informations supplémentaires (et se concentre également davantage sur la grammaire anglaise).

## 4.2 Noms

o Les noms sont regroupés en classes, qui sont numérotées selon un système de numérotation internationalement accepté. La classe nominale à laquelle appartient un nom peut être identifiée en regardant la première partie du nom, qui est appelée le préfixe de classe nominale (CP, cf. Tableau 1). Les classes 1 à 10 sont disposées par paires, les classes impaires (1, 3, 5, 7, 9) contenant les formes singulières et les classes paires (2, 4, 6, 8, 10) les formes plurielles correspondantes. Dans votre dictionnaire, les noms sont entrés sous leur forme singulière, et les pluriels doivent être recherchés sous leur forme singulière correspondante. En outre, la classe du mot-vedette est affichée en gras, ainsi que celle correspondante en maigre.

Tous les noms n'ont pas des formes à la fois singulières et plurielles - certains n'apparaissent jamais que dans la forme singulière, tandis que d'autres n'ont qu'une forme plurielle. Dans votre dictionnaire, l'absence de forme singulière ou plurielle est indiquée par un tiret (-) dans l'emplacement où l'appartenance à une classe est indiquée, par exemple setu 'silence' montre 7/-. Les noms de la classe 14 n'ont normalement pas de forme plurielle et ceux qui en ont, utilisent le préfixe pluriel de la classe 6. Les noms dans les classes 16, 17, 18 et deux classes non numérotées (parfois appelées classe N et classe ga ou classe 24) se réfèrent à l'orientation spatiale et sont appelées classes locatives. Les classes locatives, ainsi que la classe 15 (la classe de l'infinitif), ne distinguent pas les formes plurielles.

Les noms sont de loin la catégorie grammaticale la plus fréquente dans la partie dictionnaire du sotho du Nord vers l'anglais, puisqu'ils représentent 51 % de toutes les entrées. Les noms en sotho du Nord sont aussi les mots les plus importants dans toute phrase, dans le sens que la façon dont une phrase se présente (voir Section 4.5) dépend entièrement du préfixe de classe du nom. Étant donné que la composition des noms (préfixe de classe + radical du nom) est entièrement différente de celle des noms anglais, et étant donné que la manière dont les pluriels sont formés est très différente (dans le sotho du Nord, le préfixe change, comparé à l'ajout de -s ou -es à la fin en anglais), une section séparée était nécessaire. (En revanche, les verbes de base du sotho du nord fonctionnent à peu près comme les verbes en anglais, donc une section séparée sur le verbe de base du sotho du nord n'était pas nécessaire.)

Notez également que des conseils sont donnés (ici, et tout au long de la mini-grammaire) sur la façon dont les caractéristiques grammaticales ont un impact sur la façon dont le dictionnaire a été compilé, et donc sur la façon dont certains mots doivent être recherchés.

Le 'Tableau 1' mentionné ainsi que tous les autres tableaux et figures de la mini-grammaire ont été reproduits à la fin de cet article.

## 4.3 Suffixes nominaux

p Un certain nombre de suffixes nominaux peuvent être ajoutés à un substantif pour changer sa signification. Un de ces suffixes est le marqueur locatif -ng. L'ajout de -ng à un nom ajoute le sens 'dans/à/vers/de' au sens du nom. Par exemple: toropo 'ville', mais toropong 'en ville'. Dans votre dictionnaire, tous les cas fréquents de noms avec des marqueurs locatifs sont traités comme des dérivations sous le nom principal. Un autre suffixe nominal important est le suffixe diminutif -ana, utilisé pour exprimer « petit, menu, court, etc. », comme dans mokotla « sac » par opposition à mokotlana « petit sac ». En raison des changements phonétiques causés par ce suffixe, par exemple kgarebe « jeune fille » versus kgarebjana « petite fille », de telles formes ont été entrées comme mots-vedettes dans votre dictionnaire.

Sur la base de considérations de fréquence, deux types de mots ont été lemmatisés avec leurs suffixes nominaux dans le dictionnaire. Le premier, le marqueur locatif -ng, ne provoque aucun (grand) changement de son, donc les noms avec ce suffixe ont simplement été lemmatisés comme sous-lemmes. Le second, le diminutif -ana, peut provoquer des changements sonores plus importants, et avec le groupe d'utilisateurs cible à l'esprit, de tels noms ont été lemmatisés. La fonction de ce troisième sujet dans la mini-grammaire est donc double : d'abord pour indiquer que des suffixes peuvent être attachés aux noms, et ensuite pour expliquer où trouver les noms avec suffixes dans le dictionnaire.

Il est bien sûr implicite dans cette exposition que les prépositions de l'anglais peuvent être de simples suffixes nominaux en sotho du Nord. Il s'agit là de l'une des nombreuses discordances en catégories grammaticales entre la paire de langues traitée.

## 4.4 Suffixes verbaux, préfixes verbaux, verbes négatifs

q Des suffixes peuvent également être ajoutés aux verbes, tels que le marqueur relatif -go (ou -ng), le marqueur pluriel -ng, ou ce que l'on appelle les extensions verbales. Les extensions verbales simples les plus fréquemment utilisées sont répertoriées dans le Tableau 3. La forme réelle prise par ces suffixes peut varier, suivant certaines règles phonologiques. Les combinaisons courantes d'extensions verbales sont présentées dans le tableau 4. La figure 1 montre la fréquence des extensions verbales les plus importantes. Dans votre dictionnaire, la présence d'extensions verbales est toujours indiquée, avec une référence croisée au radical du verbe (lorsqu'il est présent).

Les préfixes verbaux tels que les accords de sujet (SC) et les accords d'objet (OC) sont généralement séparés du radical du verbe, mais trois types de préfixes sont fixés au radical du verbe, à savoir le préfixe réfléchi i- « soi », l'OC de la première personne du singulier n-/m- « moi », et l'OC de la classe 1 m- « elle/lui ». Pour ce dernier, cela ne se produit que lorsque le verbe qui suit commence par un b-.

Examples: ruta 'teach' > ithuta 'learn; teach oneself', thuša 'help' > nthuša 'help me', botša 'tell' > mmotša 'tell her/him'.

Dans votre dictionnaire, tous les verbes fréquents avec des préfixes attachés ont été entrés.

Les formes négatives des verbes sont formées au moyen des morphèmes négatifs ga, sa et se, qui apparaissent comme des préfixes verbaux. Dans certains cas, l'utilisation de ces morphèmes provoque le changement de la terminaison verbale de -a à -e. Par exemple: Banna ba aga sekolo. 'Les hommes construisent une école.' > Banna ga ba age sekolo. 'Les hommes ne construisent pas une école.' Dans votre dictionnaire, les formes négatives ont été entrées comme combinaisons sous les verbes qui se terminent en -e, et sont précédées de 'ga/sa/se (…)'.

Ce quatrième sujet de la mini-grammaire traite des verbes, qui représentent 37 % de toutes les entrées du dictionnaire. L'accent n'est pas mis sur les radicaux des verbes (c'est-à-dire les verbes de base), ceux-ci étant simples, mais sur les divers suffixes, préfixes et formes négatives qui entourent les radicaux des verbes.

Les suffixes -go et -ng ne sont pas problématiques, c'est pourquoi une simple mention est suffisante. Cependant, pas moins de 57% de tous les verbes entrés dans le dictionnaire contiennent une ou plusieurs extensions verbales, dont la forme orthographique est régie par une multitude de règles complexes, c'est pourquoi les tableaux 3 et 4, ainsi que la figure 1, consacrent une quantité considérable d'espace à cette question. L'accent, encore une fois, est mis sur les possibilités fréquentes seulement. Cela est particulièrement clair dans la figure 1.

Le deuxième paragraphe traite des verbes où les préfixes ont été écrits de manière conjointe, ce qui se produit pour les verbes réfléchis (76 cas dans le dictionnaire), les accords d'objet de la première personne du singulier (31 cas), et les accords d'objet de la classe 1 pour les verbes commençant par b- (13 cas). Ces formes ont été lemmatisées telles quelles, car les diverses modifications morphophonologiques rendent très difficile l'isolement des radicaux de ces verbes.

Dans le troisième paragraphe, la soi-disant convention ga/sa/se pour le sotho du Nord est brièvement décrite. Cette convention a été introduite par Prinsloo et Gouws (1996), et est un outil (approximatif) utile pour résumer de nombreux temps (négatifs) dans un seul article de dictionnaire compact. Les morphèmes négatifs peuvent bien sûr être utilisés en combinaison avec n'importe quel type de verbe, y compris ceux avec des pré- et suffixes. Au total, 14 % de tous les verbes entrés dans le dictionnaire sont des soi-disant « verbes négatifs ».

## 4.5 Système des accords

Le sotho du Nord possède un système de liaison complexe (également appelé système d'accord) dans lequel les noms sont liés au moyen d'accords à des verbes, des adjectifs, des pronoms et d'autres noms. Par exemple, les sujets sont liés aux verbes au moyen d'accords de sujet (AS) : Baithuti ba bala Seisimane. 'Les étudiants lisent l'anglais.' Lorsque le sujet est supprimé, ces accords fonctionnent comme des pronoms : Ba bala Seisimane. 'Ils lisent l'anglais.' Dans la phrase mmotoro wa gagwe 'sa voiture' (littéralement 'la voiture d'elle'), l'accord possessif (AP) wa est le lien entre la possession mmotoro et le possesseur gagwe. La forme de l'accord dépend du nom possesseur, dans ce cas mmotoro. Si un nom d'une classe différente est utilisé, l'accord changera, par exemple : dipuku tša gagwe 'ses livres'. Voir les tableaux 1 et 2 pour tous les accords.

Le système de classes nominales ainsi que le système d'accord concordial lié forment le cœur de la grammaire du sotho du Nord. Une fois que les noms et les classes nominales (Sections 4.2 et 4.3) ainsi que les verbes (Section 4.4) ont été introduits, il peut être présenté. En raison de la complexité, on n'a pas d'autre choix que de le faire sous forme de tableau, accompagné d'exemples sélectionnés. Ce qui est plutôt unique dans cette présentation basée sur le corpus, cependant, est que toutes les formes fréquentes ont été distinguées et sont typographiquement différentes des formes moins fréquentes ou non fréquentes. En effet, dans les Tableaux 1 et 2, tous les accords fréquents sont imprimés en gras, et ceux-ci correspondent également à ceux — et seulement ceux — des éléments qui ont été lemmatisés dans le dictionnaire.

## 4.6 Adjectifs

En anglais, nous disons « robe rouge », donc l'adjectif « rouge » précède le nom qu'il décrit. En sotho du Nord, les adjectifs suivent le nom : roko ye khubedu, où roko 'robe' est le nom, et ye khubedu 'rouge' l'adjectif. Les adjectifs du sotho du nord sont constitués d'un radical adjectival (dont il n'existe pas plus de 30), précédé dans la plupart des cas d'un préfixe de classe correspondant (CP) fixé à ce radical adjectival, ainsi que d'un démonstratif placé devant (DEM). Dans les deux parties de votre dictionnaire, tous les adjectifs fréquents ont été entrés en entier, leur démonstratif correspondant étant également indiqué. Voir par exemple l'entrée pour 'black' dans votre dictionnaire.

En raison du nombre limité de racines adjectives, d'autres constructions grammaticales sont utilisées pour décrire les noms en sotho du nord. Ces constructions correspondent souvent à des adjectifs anglais. Elles sont les suivantes :

Construction possessive, dans votre dictionnaire '[PC +]', qui consiste en un accord possessif (PC) suivi d'un nom : meetse a borutho 'eau chaude' (littéralement 'eau de chaleur').

Construction nominale relative, dans votre dictionnaire '[DEM +]', qui consiste en un démonstratif (DEM), suivi d'un nom relatif. Les noms relatifs appartiennent souvent à la classe 14 : bophelo bjo bonolo « vie facile ».

Construction relative verbale, dans votre dictionnaire « [DEM + SC +] », qui consiste en un démonstratif (DEM) plus un accord de sujet (SC), suivi d'un verbe qui a le suffixe relatif -go : mamapo a a elago « miel liquide ».

Contrairement au sotho du Nord, la langue anglaise possède des centaines d'adjectifs (il y en a environ 660 dans votre dictionnaire). Du côté anglais–sotho du Nord, les adjectifs qui ne sont pas fréquents en sotho du Nord sont donc abrégés. Par exemple, sous 'enormous' : [DEM +] CPgologolo ; [DEM +] kgolokgolo. La forme avec 'CP' (le préfixe de classe) est valable pour toutes les classes sauf 8 à 10, tandis que l'autre forme n'est valable que pour les classes 8 à 10.

Dans les langues bantoues, il n'existe qu'environ 30 radicaux d'adjectifs. Ces radicaux prennent un préfixe de classe, mais même alors, le nombre total d'adjectifs du sotho du Nord dans le dictionnaire ne s'élève qu'à 131 (2,6 % de tous les signes de lemmes). Contrairement aux dictionnaires existants, où l'utilisateur doit 'construire' lui-même l'adjectif ou où une liste aléatoire d'options est donnée, une approche explicite a été suivie dans les deux parties du dictionnaire. Un exemple permettra de clarifier cela. Dans Kriel et al. (1989 4 ), on trouve pour 'black' :

swart, -so (adj.-st.); … [suivi d’une sélection de combinaisons]

Alors que Prinsloo et Sathekge (1996) ont :

black ntsho, moso, baso, leso

Comparez cela au traitement de 'black' dans le dictionnaire en discussion:

black *** adjective, noun

I adjective [blacker, blackest] Öcl. 1 yo moso Her father was a tall, black man.

· Tatagwe e be e le monna yo motelele yo moso.

Öcl. 2 ba baso This can help black women, so that they have something to plant with.

· Se se ka thuša basadi ba baso gore ba be le se sengwe seo ba bjalago ka sona.

Öcl. 3 wo moso My black hair is beautiful.

· Moriri wa ka wo moso o botse.

Öcl. 4 ye meso She was wearing a dress with black and white stripes.

· O be a apere roko ya methaladi ye meso le ye mešweu.

Öcl. 5 le leso A fire was made, it was lit and the smoke drifted upwards; it was like a black cloud.

· Gwa gotšwa mollo, ya tshungwa, muši wa kuelela godimo e le leru le leso fela.

Öcl. 6 a maso The sky was covered in black clouds that were boiling like the waves of the sea.

· Legodimo le apere maru a maso a a bilogago bjalo ka maphoto a lewatle.

Öcl. 7 se seso That black car is moving. · Sefatanaga sela se seso se a sepela. Öcl. 8, cl. 10 tše ntsho She was wearing black shoes (on her feet).

· Kua maotong o be a apere dieta tše ntsho.

Öcl. 9 ye ntsho Please write in black ink.

· Hle ngwalang ka enke ye ntsho.

II noun [ pl. blacks] Öboso

◊ black with white back Öcl. 9 ye kgwadi Öcl. 10 tše kgwadi (said of a bull)

Comme on peut le voir, non seulement les formes complètes sont données (contrairement à Kriel et al.), mais les équivalents de traduction contiennent immédiatement le démonstratif aussi (contrairement à Prinsloo et Sathekge). Cette approche a été suivie pour tous les adjectifs 'réels' du sotho du Nord.

Afin de décrire les noms en l'absence de suffisamment de radicaux adjectifs, diverses constructions grammaticales sont employées en sotho du Nord, comme on peut le voir dans la mini-grammaire, à savoir accord possessif + nom, démonstratif + nom relatif, démonstratif + accord sujet + Vgo.

Enfin, dans la partie anglais vers sotho du nord du dictionnaire, les adjectifs anglais fréquents qui n'ont pas d'équivalent fréquent en sotho du nord sont présentés de manière abrégée, au moyen de la construction adjectivale qui sous-tend également le traitement de l'article pour « black » montré juste avant, à savoir, pour « black » : [DEM +] CPso ; [DEM +] ntsho.

Le traitement des adjectifs est un cas clair où l'on essaie de s'asseoir sur deux chaises simultanément, en répondant à la fois à la grammaire anglaise et à la grammaire du sotho du nord, et en reliant une partie du discours à une autre à travers les langues. Voir pour une discussion plus approfondie De Schryver (2006).

## 4.7 Pronoms

t Aucune distinction n'est faite entre « she », « he » et « it » en sotho du nord. Les pronoms absolus (et autres mots qui sont utilisés comme pronoms) sont neutres en ce qui concerne le genre ; par conséquent, le pronom absolu yena peut signifier soit « she », soit « he » ; le pronom possessif [PC +] gagwe peut signifier soit « her(s) », soit « his », et lorsqu'il est utilisé comme pronom possessif, [PC +] yona peut signifier soit « her(s) », soit « his », soit « its », par exemple : mahlo a yona « her/his/its eyes ».

Ce septième point de la mini-grammaire est comparable au premier, en ce sens qu'il n'est mentionné qu'en raison de l'attrait de la langue anglaise. Si l'on avait eu affaire, par exemple, à un dictionnaire sotho du Nord–zoulou, il n'y aurait pas eu besoin de ce point. La description ci-dessus est autonome ; il suffit d'ajouter que, pour les traductions des exemples dans la partie sotho du nord–anglais du dictionnaire, une tentative a été entreprise pour répartir les genres selon les statistiques globales du corpus. L'occurrence de "she" par rapport à "he" est de 40/60%, et il en va de même pour "her(s)" par rapport à "his".

## 4.8 Démonstratifs

u Trois positions de base sont distinguées pour les démonstratifs du sotho du nord. Les démonstratifs sont utilisés pour indiquer la distance relative entre le locuteur, la personne à qui le locuteur parle (le destinataire), et l'objet ou la personne à laquelle le démonstratif se réfère. Ces démonstratifs peuvent se référer à un objet qui est (a) relativement proche à la fois du locuteur et du destinataire (position I), (b) plus proche du destinataire où le destinataire et le locuteur sont relativement éloignés (position II), et (c) loin du locuteur et du destinataire, qui sont assez proches l'un de l'autre (position III). Voir le tableau 1 pour les différentes possibilités, y compris les positions variantes (Ia, Ib, etc.). Notez que ces positions sont également trouvées pour les copulatifs démonstratifs.

Bien qu'il n'y ait que 47 démonstratifs qui étaient assez fréquents pour être entrés dans le dictionnaire (0,9% de toutes les entrées), les deux tiers d'entre eux appartiennent aux deux premières bandes de fréquence (ce qui signifie qu'ils appartiennent aux 1 000 premiers mots de la langue sotho du nord).

Un traitement correct des démonstratifs, ainsi que des copulatifs démonstratifs connexes, est en fait particulièrement difficile au niveau microstructural. Voir De Schryver et al. (2004) pour une discussion approfondie du traitement lexicographique du copulatif démonstratif en sotho du nord. Comme le montre cet article, un traitement adéquat consiste en (a) des conseils supplémentaires au niveau microstructural (au moyen de notes de contexte ou d'utilisation), et en (b) plusieurs niveaux de renvois croisés, y compris des renvois croisés entre un tableau récapitulatif dans les matières supplémentaires et les articles du dictionnaire eux-mêmes. Les deux ont été mis en œuvre.

## 4.9 Particules locatives

v Le sotho du Nord utilise des particules locatives pour donner une description détaillée du lieu où se déroule une action ou un processus. On distingue cinq particules locatives, à savoir ka, kua, mo, ga et go. Lorsque les particules ka, kua et mo sont utilisées, elles sont suivies d'un nom au sens locatif, qui est souvent un nom avec le suffixe locatif -ng. Les particules locatives peuvent également être combinées, formant ainsi des bigrammes locatifs, composés chacun de deux particules locatives, et des trigrammes locatifs, qui sont des combinaisons de trois particules locatives. Les bigrammes fréquents sont ka kua et ka mo. Ces deux bigrammes peuvent se combiner avec ga et go, conduisant à la formation des trigrammes ka kua ga, ka kua go, ka mo ga et ka mo go. Voir la Figure 2 pour la distribution relative de ces particules, et la Figure 3 pour un moyen mnémotechnique pour se souvenir des combinaisons qui se produisent.

En moyenne, un mot sur cent dans le texte et la parole du sotho du Nord est une particule locative individuelle (cf. De Schryver et Taljard 2006: 141-142). Évidemment, on ne peut pas écrire ou parler sans elles. Même certains des bigrammes et trigrammes sont relativement fréquents. Comme pour les démonstratifs et les copulatifs démonstratifs, la principale difficulté d'un point de vue lexicographique est de traiter correctement la sémantique des particules locatives. En tant que tel, la fonction principale de ce neuvième point dans la mini-grammaire est de servir de pointeur vers les particules elles-mêmes — unigrammes, bigrammes et trigrammes — où l'on peut trouver plus d'informations à leur sujet. 2

## 4.10 Ton

Le sotho du Nord est une langue à tons, distinguant deux tons de base, à savoir le ton haut (H) et le ton bas (L). Chaque mot a son schéma tonal, qui peut changer selon l'environnement phonologique (ou sonore) dans lequel il apparaît. Le schéma tonal pour le mot mosegare « midi » est LHLH, ou mòségàré. Le ton peut être utilisé pour distinguer entre des mots qui s'écrivent de la même manière, mais qui ont des significations différentes : anega (LLL) signifie « raconter ; narrer », tandis que anega (HLL) signifie « suspendre (quelque chose d'humide) ». Ce n'est pas la tradition d'indiquer le ton dans les textes de Sotho du Nord, et cela n'est pas non plus indiqué dans votre dictionnaire.

En tant que compilateurs de dictionnaires, on nous a fréquemment demandé pourquoi nous n’indiquions pas le ton dans nos ouvrages de référence sur le sotho du Nord. Le paragraphe ci-dessus résume le problème. Tolle lege.

## Remerciements

Gilles-Maurice de Schryver tient à remercier l'Université de Gand pour son soutien continu à ses voyages d'étude en Afrique du Sud. Un grand merci également à l'Éditeur qui a accepté de se lancer dans ce projet innovant.

## Notes de fin

1. Pour ce que cela vaut, au moment de la rédaction, une recherche de phrase Google pour "corpus-based dictionary grammar" (avec les guillemets) ne renvoie aucun résultat. En comparaison, une recherche d'un mot aussi exotique que "automagically" renvoie plus de 2,3 millions de résultats (avec un clin d'oeil à D. Joffe).

2. Ce faisant, l'utilisateur sera sûrement récompensé. Par exemple, à ka mo ga, ce qui doit être l'exemple le plus frappant du corpus peut être trouvé, à savoir :

ka mo ga locative particles Ö on the side of Megokgo e tletše mahlo ka lebaka la moya, mongwe o etla ka mo ga hlogo mongwe ka thoko yela gomme e gahlana ka morago ga hlogo.

· Les larmes remplissaient ses yeux à cause du vent, l’une tournant de ce côté de la tête, l’autre de ce côté-là, se réunissant à l’arrière de la tête.

## Notes

Tableau 1: Système de classes nominales et accord concordant en sotho du nord

p14-01.png

p15-01.png

Tableau 2 : Informations de base correspondantes pour les première et deuxième personnes

p15-02.png

p16-01.png

## Références

Biber, D. et al. 1999. Longman Grammar of Spoken and Written English. Harlow: Pearson Education.

Corréard, M.-H. (Ed.). 2002. Lexicography and Natural Language Processing. A Festschrift in Honour of B.T.S. Atkins. Grenoble: EURALEX.

De Schryver, G.-M. 2006. Compiling Modern Bilingual Dictionaries for Bantu Languages: Case Studies for Northern Sotho and Zulu.

Corino, E. et al. (Eds.). 2006. Atti del XII Congresso Internazionale di Lessicografia, Torino, 6–9 settembre 2006/Proceedings XII Euralex International Congress, Torino, Italia, September 6th–9th, 2006: 515-525. Alessandria: Edizioni dell'Orso.

De Schryver, G.-M. and G. De Pauw. 2007. Dictionary Writing System (DWS) + Corpus Query Package (CQP): The Case of TshwaneLex. Lexikos 17: 226-246.

De Schryver, G.-M. and E. Taljard. 2006. Locative Trigrams in Northern Sotho, Preceded by Analyses of Formative Bigrams. Linguistics, An Interdisciplinary Journal of the Language Sciences 44(1): 135-193.

De Schryver, G.-M. et al. 2004. The Lexicographic Treatment of the Demonstrative Copulative in Sesotho sa Leboa — An Exercise in Multiple Cross-referencing. Lexikos 14: 35-66.

De Schryver, G.-M. et al. 2006. Do Dictionary Users Really Look Up Frequent Words? — On the Overestimation of the Value of Corpus-based Lexicography. Lexikos 16: 67-83.

Google. 2007. Google Search Engine [online]. Available http://www.google.com/.

Kriel, T.J., E.B. van Wyk and S.A. Makopo. 1989 4. Pukuntšu woordeboek, Noord-Sotho–Afrikaans, Afrikaans–Noord-Sotho. Pretoria: J.L. van Schaik.

Prinsloo, D.J. and R.H. Gouws. 1996. Formulating a New Dictionary Convention for the Lemmatization of Verbs in Northern Sotho. South African Journal of African Languages 16(3): 100-107.

Prinsloo, D.J. and B.P. Sathekge. 1996. New Sepedi Dictionary, English–Sepedi (Northern Sotho), Sepedi (Northern Sotho)–English. Pietermaritzburg: Shuter & Shooter.

Sinclair, J.M. (Ed.). 1987. Looking Up. An Account of the COBUILD Project in Lexical Computing and the Development of the Collins COBUILD English Language Dictionary. London/Glasgow: Collins ELT.

Notes for Tables 1 and 2: All the words printed in bold in Tables 1 and 2 belong to the top-frequency words in Northern Sotho, and are thus included in your dictionary. In order to complete the table, the other forms (in non-bold) have been added, as you may also read or hear them, even though their frequency is low.

For the N- in Table 2, see the discussion of the verbal prefixes on page X, point q, on the object concord of the first person singular n-/m- 'me'.

Tableau 3 : Extensions verbales simples (les plus fréquentes uniquement, par ordre de fréquence)

p17-01.png

Tableau 4 : Extensions verbales multiples (seules les plus fréquentes, par ordre de fréquence)

p17-02.png

p18-01.png

Figure 2 : Représentation graphique de la fréquence des particules locatives

p19-01.png

Figure 3 : Mémo des combinaisons possibles de particules locatives

p19-02.png
