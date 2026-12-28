> Machine translation (fr) of "KIU (Kiswahili–Italiano-UniOr): The UniOr online Dictionary for Italian L1 Swahili Learners" by Flavia Aiello, Rosanna Tramutoli, https://lexikos.journals.ac.za/pub/article/view/1798, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KIU (Kiswahili–Italiano-UniOr) : Le dictionnaire en ligne UniOr pour les apprenants italiens (L1) de swahili

Flavia Aiello, Rosanna Tramutoli

**Affiliations**  
Flavia Aiello, Department of Asian, African and Mediterranean Studies,  
University of Naples 'L'Orientale', Italy ()  
and  
Rosanna Tramutoli, Department of Asian, African and Mediterranean  
Studies, University of Naples 'L'Orientale', Italy  
()

## Résumé

KIU est un dictionnaire bilingue swahili-italien en ligne avec environ 6000 entrées, destiné principalement aux apprenants italophones du swahili et qui a été développé à l'Université de Naples « L'Orientale ».

Le projet a été lancé en 2003 par M. Toscano et développé avec la collaboration d'experts en langues et de jeunes chercheurs jusqu'en 2009 dans le but d'offrir en ligne des ressources lexicales du swahili vers l'italien pour les apprenants de la langue. Après une longue interruption, les travaux ont été repris en 2019 par les auteurs de cet article en collaboration avec M. Toscano et une équipe de techniciens informatiques experts. Le travail actuel consiste en le développement ex novo du logiciel de dictionnaire, qui était devenu obsolète, ainsi qu'en une refonte de certaines caractéristiques lexicographiques.

Dans ce rapport, nous allons montrer comment la version mise à jour du logiciel de dictionnaire a été mise en œuvre, avec des fonctionnalités pertinentes orientées vers les apprenants, en tenant compte des caractéristiques lexicographiques standard des dictionnaires bilingues swahili–italien. Ce dictionnaire représente un soutien précieux pour les apprenants de L2 et est le seul dictionnaire en ligne swahili-italien spécialement conçu pour les étudiants universitaires et les utilisateurs italiens en général.

## Mots-clés

SWAHILI, ITALIEN, DICTIONNAIRE EN LIGNE, APPRENANTS, LEXICOGRAPHIE

Opsomming: KIU (Kiswahili–Italiano-UniOr): Die UniOr aanlyn woordeboek vir Italiaanse L1-Swahili-aanleerders. KIU is 'n aanlyn tweetalige Swahili–Italiaanse woordeboek met ongeveer 6000 inskrywings wat hoofsaaklik gerig is op Italiaanse L1-Swahili-aanleerders en wat deur die Universiteit van Napels 'L'Orientale' ontwikkel is.

Die projek is in 2003 deur M. Toscano van stapel gestuur en is met die samewerking van taalkundiges en jong navorsers tot 2009 ontwikkel met die doel om aanlyn leksikale hulpbronne uit Swahili na Italiaans vir aanleerders van die taal aan te bied. Ná 'n lang onderbreking is die werk in 2019 deur die outeurs van hierdie artikel in samewerking met M. Toscano en 'n span kundige IT-tegnici hervat. Die werk bestaan tans uit die ex novo-ontwikkeling van die woordeboeksagteware wat verouderd geraak het asook uit 'n herontwerp van sommige leksikografiese kenmerke.

In hierdie verslag sal ons aantoon hoe die opgegradeerde weergawe van die woordeboeksagteware, met inagneming van die standaard leksikografiese eienskappe van Swahili–Italiaanse tweetalige woordeboeke, geïmplementeer is met relevante aanleerder-georiënteerde kenmerke. Die

woordeboek verleen waardevolle steun aan L2-aanleerders en is die enigste aanlyn Swahili–Italiaanse woordeboek wat spesifiek vir universiteitstudente en vir Italiaanse gebruikers oor die algemeen geskep is.

Sleutelwoorde: SWAHILI, ITALIAANS, AANLYN WOORDEBOEK, AANLEERDERS, LEKSIKOGRAFIE

## 1. Aperçu des ressources lexicographiques existantes pour les apprenants de swahili dont la langue maternelle est l'italien

La lexicographie swahili, y compris les dictionnaires bilingues, a commencé dans les dernières décennies du 19ème siècle, et à l'époque coloniale a été pratiquée par des étrangers qui sont venus en Afrique de l'Est soit comme missionnaires ou administrateurs coloniaux (Chuwa 1996: 324). 1

Après l'indépendance des États d'Afrique de l'Est, la lexicographie swahilie a continué à se développer dans un contexte de développement du swahili dans une vaste zone géoculturelle et dans de multiples contextes d'utilisation de la langue. En Tanzanie, cela a été particulièrement le cas. Là-bas, la langue est devenue le principal moyen de communication dans le secteur public (éducation de base, administration, tribunaux, assemblée nationale, médias, etc.) grâce à l'engagement d'experts du Conseil national du swahili (Baraza la Kiswahili la Taifa, BAKITA) et de l'Institut du swahili de l'Université de Dar es Salaam (Taasisi ya Uchunguzi wa Kiswahili 2, TUKI). Ces institutions, outre la production de dictionnaires généraux, monolingues et bilingues (SWA–ENG et ENG–SWA), ont créé et diffusé des terminologies pour de nombreux domaines d'utilisation de la langue, tels que le droit, la science et l'informatique (Sewangi 2007; Aiello et Toscano 2017). Des dictionnaires bilingues ont également été produits au fil des ans dans les pays où le swahili est enseigné à l'université (comme la France, l'Allemagne, la Russie, etc.). 3 Tout au long de l'histoire de la lexicographie swahilie, la plupart des nouveaux dictionnaires étaient basés sur leurs prédécesseurs. À partir des années 2000, cependant, des dictionnaires innovants basés sur des corpus ont également commencé à apparaître (Wójtowicz 2016: 402), tels que le dictionnaire swahili-finnois (Abdulla et al. 2002) et le dictionnaire swahili-polonais de Wójtowicz (2003), qui est également disponible en ligne (voir Wójtowicz et Bański 2012 pour plus de détails).

En effet, depuis les années 1990, plusieurs dictionnaires électroniques bilingues ont été développés pour les apprenants de swahili L2, la majorité d'entre eux ciblant les anglophones. Un dictionnaire en ligne SWA–ENG communautaire a été lancé en 1994 à l'Université de Yale sous le nom de Internet Living Swahili Dictionary, plus tard géré par l'association Kamusi Project International dans le but d'incorporer d'autres langues (www.kamusi.org). Les dictionnaires SWA–ENG et ENG–SWA produits par TUKI sous forme imprimée sont également accessibles en ligne en tant que bases de données de base listant les entrées par ordre alphabétique via les liens https://swahili-dictionary.com/swahili-english et https://swahili-dictionary.com/english-swahili respectivement. Le dictionnaire TshwaneDJe Swahili–English (https://tshwanedje.com/dictionary/swahili/) est un dictionnaire de swahili basé sur corpus, téléchargeable après achat. Il est basé sur des données de corpus sur le Web, avec plus de 16 000 entrées et phrases et plus de 36 000 équivalents de traduction. Actuellement, le dictionnaire SWA–ENG / ENG–SWA le plus populaire disponible gratuitement en ligne est le Glosbe - Swahili–English dictionary (https://it.glosbe.com/sw/eng) qui fait partie du dictionnaire multilingue Glosbe (6000 langues) créé par une équipe polonaise et qui offre des traductions créées par les utilisateurs ou générées automatiquement sur la base d'une base de données d'exemples traduits.

Toutes ces nombreuses œuvres lexicographiques, tant imprimées qu'en ligne, peuvent être utilisées par les étudiants de swahili L2 de l'Université de Naples 'L'Orientale' (désormais UniOr), qui peuvent trouver de nombreux dictionnaires bilingues dans notre bibliothèque et ont un accès Wi-Fi gratuit à Internet. Beaucoup d'étudiants italiens, cependant, trouvent difficile d'utiliser un dictionnaire bilingue qui n'est pas dans leur langue maternelle pour leurs exercices (exercices répétitifs, tests de compréhension, traductions, production orale, etc.), surtout pendant les premières années de leurs études lorsqu'ils n'ont pas une maîtrise parfaite de l'anglais ou d'autres langues étrangères. De plus, les étudiants avancés de swahili ont un grand besoin de ressources en italien, car la traduction de textes littéraires et d'autres écrits spécialisés (par exemple des essais ou des articles de journaux sur la politique) est l'un des axes de l'enseignement du swahili à UniOr. C'est ainsi que cela a été depuis que l'enseignement a été établi en 1969 par E. Bertoncini Zúbková, une érudite internationalement reconnue de la langue et de la littérature swahilies, dont l'activité éducative était étroitement liée à la recherche sur le lexique swahili, aboutissant à la production de listes de mots et de vocabulaire. Ce travail énorme est resté largement inédit, à l'exception d'un petit vocabulaire (Vocabolario swahili–italiano e italiano–swahili, Opera Universitaria I.U.O., Naples 1977), qui est maintenant épuisé.

En ce qui concerne les ouvrages lexicographiques bilingues destinés aux apprenants italiens, trois dictionnaires ont été publiés jusqu'à présent. Il s'agit du Vocabolario kiswahili–italiano e italiano–kiswahili de Vittorio Merlo Pick (EMI, Turin 1961, réédité en 1978, actuellement épuisé), du Dizionario swahili de poche de Maddalena Toscano. Swahili–italiano, italiano–swahili (Vallardi, Milan 2004) et le Dizionario swahili de Gianluigi Martini. Swahili–italiano, italiano–swahili (Hoepli, Milan 2016). De plus, un ouvrage terminologique, à savoir un glossaire linguistique swahili–italien de Rosanna Tramutoli (Kamusi ya isimu Kiswahili–Kiitaliano, TUKI, Dar es Salaam 2018), a été publié par la maison d'édition de l'Institut de swahili de l'Université de Dar es Salaam dans le cadre d'un accord de coopération de longue date avec UniOr. Toutes ces œuvres destinées aux locuteurs italiens sont, cependant, au format imprimé et seulement partiellement disponibles dans la bibliothèque de UniOr. En ce qui concerne les ressources en ligne pour les apprenants italiens de swahili, les dictionnaires suivants sont ceux disponibles sur le web:

(1) Glosbe — Dizionario Swahili–italiano (https://it.glosbe.com/sw/it), aussi IT–SWA, dans le cadre du dictionnaire multilingue Glosbe mentionné ci-dessus, qui contient de nombreuses entrées, mais n’est pas toujours fiable. Il présente un certain nombre de résultats incorrects, comme dans la fig. 1, où la deuxième traduction du mot utumishi, « battuta » (revers), est complètement fausse, tout comme la traduction italienne de l'exemple. 4 Dans certains cas, lorsque la traduction est manquante, Glosbe propose certaines 'hypothèses' en utilisant un algorithme et l'utilisateur est averti d'être prudent. C'est le cas, par exemple, lorsque nous recherchons des formes grammaticales telles que les possessifs, les démonstratifs, etc. avec leur accord de classe comme dans la fig. 2. Au lieu d'une traduction directe de *yako* (possessif de la deuxième personne *-ako* + accord verbopronominal de classe 9 [singulier] *y-*), c'est-à-dire « *tuo, tua* » (ton, ta, possessif singulier de la deuxième personne se référant à un nom masculin ou féminin), il y a une liste de résultats trompeurs car les traductions italiennes sont dérivées des traductions anglaises, et « *your* » peut être traduit en italien par « *tuo, tua* » mais aussi par « *tue, tuoi* » (tes, possessif singulier de la deuxième personne se référant à un nom masculin ou féminin sous forme plurielle) et « *vostro, vostra, vostre, vostri* » (votre, vos, possessif pluriel de la deuxième personne se référant à un nom masculin ou féminin sous forme singulière ou plurielle).

p04-01.png

Fig. 1 : Traduction incorrecte dans Glosbe — Dizionario Swahili–italiano

p04-02.png

Fig. 2 : Formes grammaticales dans Glosbe — Dizionario Swahili–italiano

(2) Online Swahili Italian Dictionary (http://www.etranslator.ro/swahili-italian-online-dictionary.php) (également IT-SW), qui fournit des traductions automatiques à travers l'anglais et semble être encore moins fiable, comme nous le voyons dans la figure 3 où yako (voir l'explication ci-dessus) a été mal traduit en italien comme 'il vostro' (votre/vos, deuxième personne du pluriel possessif se référant à un nom masculin dans la forme singulière).

p05-01.png

Fig. 3 : Online Swahili Italian Dictionary

(3) 17minute-languages — Dizionario gratuito online: Italiano–swahili (https://www.17-minute-languages.com/it/dizionario-di-swahili/), che permette la ricerca di SWA–IT e IT–SWA e funziona come un traduttore automatico offrendo una lista delle phrases contenant (dans la traduction italienne) le mot ou la forme recherché(e). Les résultats sont parfois incorrects ou manquent de la traduction principale, de base comme, par exemple, dans la figure 4, montrant le résultat pour le mot 'amore' (amour). Ici, nous ne trouvons pas les traductions principales en swahili pour 'amore' (mapenzi, mahaba, upendo) mais deux exemples : (1) barua la (sic!) kimapenzi = la lettera d'amore (lettre d'amour), où le mot swahili mapenzi est utilisé d'une manière particulière, à savoir avec un préfixe ki- ayant une fonction attributive ; (2) sikitika = soffrire le pene d'amore (souffrir les peines d'amour). En réalité, le verbe swahili sikitika signifie 'être désolé, être triste', ce qui a clairement été traduit en italien par 'soffrire le pene d'amore' dans un contexte spécifique.

p06-01.png

Fig. 4 : 17minute-languages — Dizionario gratuito online Italiano–swahili

De même, lors de la recherche de la traduction italienne de mapenzi (voir fig. 5), la première traduction donnée dans les dictionnaires imprimés swahili–italien, 'amore', n'est pas mentionnée, au lieu de cela nous voyons deux exemples : (1) barua la kimapenzi, la même expression que commentée ci-dessus, qui, de plus, est grammaticalement incorrecte, car elle présente barua comme un nom appartenant à la classe 5/6, alors qu'il appartient à la classe 9/10 ; 2) fanya mapenzi (faire l'amour).

p06-02.png

Fig. 5: Traduction incorrecte de mapenzi dans Dizionario gratuito online

(4) Vocabolario Italiano–Swahili, sur la page web 'Changamano Onlus/Karibu!' de Nino Vessella (https://swahili.it/glossword/index.php?a=index&d=1; dernière mise à jour en 2008). Ce dictionnaire est une ressource utile, mais il ne permet que la recherche IT–SWA. Les entrées sont principalement basées sur le Vocabolario kiswahili–italiano e italiano–kiswahili de Vittorio Merlo Pick mentionné ci-dessus; par exemple, l'entrée suivante 'amore' est très similaire dans les deux dictionnaires (voir fig. 6 et 7) :

p07-01.png

Fig. 6 : « amore » dans le Vocabolario Italiano–Swahili

p07-02.png

Fig. 7: 'amore' dans le dictionnaire IT–SWA de Vittorio Merlo Pick

On y trouve aussi quelques ajouts liés au nouveau lexique, par exemple le SIDA (en swahili UKIMWI, l'acronyme de Upungufu wa Kinga Mwilini, littéralement 'déficit de protection dans le corps'), bien qu'il manque d'autres vocabulaires contemporains, comme des mots liés à l'informatique (e-mail, Internet, web, etc.).

Il ressort de cet aperçu que les ressources lexicographiques en ligne pour les apprenants italiens de swahili ne sont pas entièrement satisfaisantes, en particulier en ce qui concerne la direction SWA–IT. Cette réalité a inspiré l'idée de développer un outil lexicographique accessible via Internet afin d'aider nos étudiants dans leurs exercices et traductions lorsqu'ils sont éloignés de l'université. Ce besoin de ressources en ligne s'est également manifesté vivement avec la survenue de la pandémie de Covid-19, puisque les bibliothèques de l'UniOr étaient fermées, et que toutes les activités d'enseignement étaient basées sur des plateformes numériques.

## 2. KIU : le dictionnaire en ligne swahili–italien mis à jour pour les apprenants

Le développement d’une ressource lexicographique en ligne pour les apprenants italiens (UWAZO) a été initié au début des années 2000 par M. Toscano dans un contexte de renouvellement des cours de swahili à l’UniOr et a été encouragé par l’introduction des nouvelles technologies numériques, qui ont révolutionné l’enseignement des langues étrangères. Le dictionnaire en ligne swahili–italien UWAZO était basé sur les directives T.E.I. 5 et a été développé à l'UniOr entre 2003 et 2009.

L’ancien logiciel utilisé pour UWAZO était devenu obsolète et afin de répondre au besoin croissant de ressources d’apprentissage numériques mises à jour pour les étudiants en swahili, en particulier les débutants, un logiciel lexicographique mis à jour, à savoir KIU (Kiswahili–Italiano UniOr), a été conçu. Ce travail a été réalisé de 2020 à 2022 par une équipe d'experts sur la base des indications lexicographiques reçues par les auteurs de l'article présent, en collaboration avec M. Toscano. Le projet de dictionnaire visait à créer des logiciels mis à jour qui seraient développés conformément aux pratiques lexicographiques récentes.

Le dictionnaire swahili-italien est conçu principalement comme un outil didactique pour les étudiants en swahili, mais en même temps il convient à un public plus large, y compris les personnes travaillant pour des ONG italiennes, le personnel des associations et institutions culturelles, le personnel des ambassades, les touristes, les hommes d'affaires et toute personne intéressée par la langue et la culture swahilies. Bien qu'il existe très peu de ressources lexicales disponibles pour les étudiants dont la L1 est l'italien et qui apprennent le swahili, ce dictionnaire en ligne servira de support à l'apprentissage des langues et complétera d'autres matériels pédagogiques et dictionnaires papier utilisés en classe. Le dictionnaire KIU sera publié en ligne sur un site web dédié lié au site web de l'UniOr, 6 et sera accessible gratuitement aux étudiants universitaires et au grand public.

Le site web du projet lexicographique, en plus d'être une interface de dictionnaire, contient une introduction, des informations sur la langue, un guide de l'utilisateur du dictionnaire, un aperçu grammatical, et des informations sur la manière de citer le travail lexicographique. L'interface de KIU sera accessible via une page web générale qui inclura une description du projet de recherche lexicographique, des publications académiques de l'équipe lexicographique, des informations sur le logiciel, ainsi que tous les contacts et crédits des sujets et institutions impliqués dans le projet. 7 Contrairement aux dictionnaires imprimés, il sera possible de faire des recherches dans KIU sans limites, et il est facile à maintenir et à développer. La base de données contient environ 6 000 entrées. La plupart d'entre elles ont été sélectionnées à partir d'une liste de fréquence du swahili (Bertoncini Zúbková 1973) et de diverses autres sources, par exemple Merlo-Pick 1961 et Toscano 2004 (voir par. 1 concernant d'autres dictionnaires swahili–italien). Les sources incluent également le lexique utilisé dans les matériaux d'enseignement des cours de swahili par le prof. E. Bertoncini Zúbková. De plus, en plus des ensembles complets de formes fléchies, des ensembles fermés de mots tels que les jours de la semaine, les mois, et le lexique général, le dictionnaire contient également un vocabulaire spécifique recueilli par des étudiants et des chercheurs qui ont travaillé sur des ensembles choisis qu'ils ont trouvés utiles dans leurs études, comme les parties du corps ou l'immigration.

Suivant les lignes directrices du T.E.I. pour les dictionnaires imprimés, la structure de la base de données KIU est basée sur différents groupes qui comprennent une liste fixe d'éléments avec position libre. Des éléments sous-classes sont également disponibles. Les principaux groupes T.E.I. utilisés dans KIU incluent : Gruppo grammaticale (Groupe grammatical), Traduzione (Traduction), Esempio (Exemple), Esempio Tradotto (Exemple traduit), Confronta (Référence croisée), DictScrap (notes supplémentaires concernant les indications grammaticales ou l'usage spécifique). De plus, des listes ouvertes d'étiquettes, à définir par l'opérateur, sont possibles.

Il est librement accessible en ligne par les utilisateurs et prend en charge deux niveaux d'accès différents selon le rôle. Les administrateurs ont le plus haut niveau d'accès à la base de données et peuvent mettre en œuvre et modifier des données, ainsi que configurer et gérer les comptes des étudiants et/ou des collaborateurs. Les étudiants et les apprenants auront un accès complet à la base de données et aux outils logiciels, à l'exception de la publication de données qui nécessite l'approbation des administrateurs.

De plus, en plus du dictionnaire swahili–italien, le nouveau logiciel a été conçu pour être étendu à d'autres langues bantoues. En particulier, une base de données lexicale zoulou–italienne (incluant une collection de vocabulaire du corps) est en cours de développement par R. Tramutoli et sera accessible via la page d'accueil générale du projet lexicographique.

Les sections suivantes décrivent brièvement la microstructure et la macrostructure du dictionnaire ainsi que les outils logiciels utilisés pour mettre en œuvre des fonctionnalités axées sur l'apprenant.

## 3. Entrées de dictionnaire dans KIU

Les langues bantoues sont caractérisées par un système de classes complexe, chaque classe étant exprimée par un préfixe de nom; les classes sont généralement appariées au singulier et au pluriel, par exemple cl. 1 est singulier, + humain; cl. 2 est pluriel, + humains. En dehors des classes 12 et 13 (non productives dans la langue) et des classes 11–14 qui ont fusionné en une seule classe, le système de classes nominales du swahili comprend 15 classes nominales. Les mots swahilis sont composés dans un ordre principal et de base, c'est-à-dire Morphème(s) + Radical 8 :

noms : préfixe de classe + radical nominal (classes nominales : cl. 1/2, 3/4, 5/6, 7/8, 9/10, 11–14/10 ; noms verbaux : classe 15 ; classes « locatives » : 16, 17, 18) 9 (voir Tableau 1) ;

adjectifs : accords adjectivaux (cl. 1…18) + radical adjectival (les préfixes nominaux et les accords adjectivaux sont généralement identiques, sauf pour l'accord myclass 4 qui se produit avec les adjectifs commençant par les voyelles e- ou o-, et pour les classes 11–14 qui suivent le même accord adjectival que les noms de la classe 3)

pronominals: pronominal concords (cl. 1…18) + stem; stem + pr. conc. (1…18) (see Table 2);

verbs: subject class concords (cl. 1…18) + tense marker + (relative conc. cl.1…18) + (object concords cl. 1…18) + verbal stem + final vowels/ extensions (see Table 3).

Tableau 1: Préfixes de classes de noms

p10-01.png

Tableau 2 : Accords pronominaux (possessifs et démonstratifs)

p10-02.png

Tableau 3 : Accord du sujet (AS), accord de l'objet (AO), accord du relatif (AR)

p11-01.png

Le swahili est une langue agglutinante, ce qui signifie que les morphèmes sont juxtaposés pour former des mots. Au sein de la tradition lexicographique swahilie, la stratégie de lemmatisation acceptée consiste à lister les noms sous leurs formes pleines singulières avec les préfixes de classe, tandis que les accords des verbes, des numéraux, des pronoms et des adjectifs fléchis sont ignorés, et seuls les radicaux sont listés (Wójtowicz 2016: 410). Ainsi, dans les dictionnaires imprimés standards, nous trouvons les types suivants d'entrées swahilies:

nouns: singular form (moyo→mioyo; moyoni, mioyoni 13 );

adjectifs : radical (-baya→mbaya, wabaya, mibaya, baya, mabaya, kibaya, vibaya, kubaya, pabaya, mubaya) ;

Les pronoms : radical (h-→huyu, hawa, huu, hii, hili, haya, hiki, hivi, hizi, huku, hapa, humu ; huyo, hao, etc.) ;

verbes : radical (-soma→-somea, -someka, -somesha, -somwa, -somana, etc.)

formes invariables (certaines prépositions, conjonctions, adverbes, etc.).

Le problème de la compilation de dictionnaires pour les apprenants élémentaires est souvent présenté en lexicographie bantoue comme un débat entre la « lemmatisation par radical » (souvent considérée comme la « bonne taille ») et la « lemmatisation par mot » (typiquement la « mauvaise taille », ou du moins regardée avec mépris, surtout par les linguistes) (De Schryver 2010 : 162 ; voir aussi Prinsloo 2009 : 152-153).

Le débat sur l'arrangement approprié du lexique bantou a été clairement résumé par Bennett (1986 : 3-4), qui met en évidence comment le système dérivationnel complexe des langues bantoues pose des difficultés :

Si les éléments sont alphabétisés par préfixe […] un verbe sera listé loin de ses dérivations nominales, aussi transparentes soient-elles. […] Une école concurrente organise le lexique par radical ou racine ; cela regroupe utilement les éléments apparentés et économise les renvois. Malheureusement, dans un tel système, l'utilisateur doit être capable d'identifier le radical, ce qui, étant donné la morphophonémique parfois complexe des langues bantoues, peut ne pas être facile.

Considérant que les étudiants en swahili sont habitués à la 'tradition de la racine' lexicographique, dans le dictionnaire en ligne KIU nous avons décidé de choisir des solutions trouvées dans presque tous les dictionnaires swahili en ce qui concerne le processus de lemmatisation. Par conséquent, nous avons listé les radicaux seuls pour les verbes, les numéraux et les adjectifs fléchis, en ignorant les accords. Cependant, il a été soutenu que la soi-disant « tradition du radical » dans la rédaction de dictionnaires des langues bantoues est inadéquate pour les jeunes apprenants, qui échouent à isoler les radicaux (voir De Schryver 2010). Dans certains cas, par conséquent, nous avons décidé de rejeter les solutions lexicographiques traditionnelles généralement adoptées dans les dictionnaires imprimés et avons répondu aux besoins des apprenants débutants en optant pour la lemmatisation des mots entiers pour les ensembles grammaticaux fermés tels que les pronoms (en incluant également les radicaux comme entrées séparées).

Ainsi, chaque entrée du dictionnaire comprend les types d'informations suivants:

Mot-vedette

[Variante(s) du mot-vedette]

[Pluriel complet des noms]

PoS (partie du discours), c'est-à-dire la catégorie grammaticale

classe nominale

Traduction (glose et/ou description)

Exemples (citations, collocations, expressions idiomatiques, proverbes, etc.)

Traductions d'exemples

[Référence croisée]

p13-01.png

Fig. 8 : Capture d'écran de la recherche d'entrée 'moyo' dans KIU

Toutes les entrées contiennent une indication de la catégorie grammaticale (PoS) et au moins une explication simple. La plupart des éléments sont divisés en sous-éléments et complétés par des exemples d'utilisation. Les formes grammaticales fléchies en particulier contiennent divers exemples d'utilisation se référant aux différentes significations et fonctions. La plupart des exemples ont été tirés du corpus numérique UniOr de textes swahilis, actuellement disponible uniquement hors ligne, qui a été collecté par M. Toscano en collaboration avec un certain nombre d'étudiants et de chercheurs. Il s'agit d'un petit corpus brut non étiqueté de swahili (1 million de mots) composé principalement d'environ cinquante textes complets, pour la plupart de la littérature écrite contemporaine, avec l'ajout de quelques récits oraux et d'œuvres non littéraires (essais socio-politiques, manuels d'agriculture, études des médias, informatique). Le corpus est à la disposition des chercheurs et des étudiants en maîtrise pour leurs recherches de thèse sur la langue, la littérature et la linguistique swahili.

Chaque entrée est également classée selon le type:

forme (noms ou entrées invariables);

radical grammatical (verbes, pronoms, adjectifs, entrées variables en général)

morphème: p. ex. préfixes de noms, préfixes de sujets, marqueurs d'objets, suffixes de dérivation, etc.;

composés.

Compte tenu de la structure des mots swahilis et des éléments des entrées du dictionnaire, il est évident que, puisque nous travaillons avec une langue bantoue, nous devons faire face à des problèmes qui ne sont pas rencontrés par les lexicographes travaillant avec des langues européennes.

Ces problèmes sont principalement liés à deux questions : la forme des entrées et la présentation des nombreux dérivés d'une seule racine (Wójtowicz 2016 : 410). Dans les sections suivantes, nous allons explorer les défis et les difficultés concernant la conception d'un nouveau dictionnaire swahili en ligne comme un outil d'apprentissage / enseignement de la langue.

## 4. Comment transférer des connaissances grammaticales spécifiques dans un dictionnaire en ligne

KIU est un dictionnaire pour apprenants ; ainsi, à la différence des dictionnaires standards, il a parmi ses objectifs celui de soutenir les étudiants en swahili dans l'apprentissage autonome de la langue. Il le fait non seulement en construisant un lexique à jour et complet, mais aussi en guidant les étudiants à travers un processus de recherche basé sur un système de compétences grammaticales interdépendantes. Dans la construction du dictionnaire en ligne swahili–italien, nous avons rencontré plusieurs défis qui soulignent le processus difficile de transfert de toutes les connaissances grammaticales et descriptions linguistiques utiles pour les étudiants en swahili de niveau débutant dans une base de données lexicographiques. Sans aucun doute, un dictionnaire en ligne est beaucoup plus complet et permet plus de types de recherche pour les entrées par rapport à un dictionnaire imprimé, ainsi il représente un outil précieux pour les apprenants du swahili de niveau débutant. Néanmoins, avant de présenter les nouvelles fonctionnalités du dictionnaire (voir par. 5), nous devrions éclaircir les limitations et les difficultés rencontrées dans la production d'un dictionnaire swahili pour apprenants.

Le système de classes nominales du swahili est assez standardisé et homogène. Chaque classe nominale est exprimée par des préfixes qui marquent tous les éléments d'une phrase swahilie et encodent ainsi les informations grammaticales nécessaires à l'accord grammatical. Néanmoins, dans certains cas, outre la connaissance des préfixes de classe, d'autres compétences sémantiques et grammaticales, qui peuvent difficilement être incluses dans les entrées des dictionnaires imprimés standard, sont nécessaires pour construire une phrase swahili correcte. Par exemple, les étudiants de swahili de niveau débutant rencontrent d’énormes difficultés à appliquer la règle de l’accord des noms animés, c’est-à-dire que les noms dont le sens se réfère à des entités animées suivent généralement le même accord grammatical que ces dernières, même s’ils n’appartiennent pas à la classe 1/2. De plus, cette règle ne s'applique pas aux possessifs avec des noms de la classe 9/10 indiquant des êtres humains, qui, seulement dans ce cas spécifique, suivent l'accord possessif des noms de la classe 9/10:

p14-01.png

Outre les entrées lexicales, la liste des mots-vedettes du dictionnaire comprend également des morphèmes grammaticaux, tels que les préfixes de classe nominale, et, puisqu'il n'est pas possible de traduire les morphèmes en italien, leur fonction en swahili est expliquée. Cependant, la classe 9/10 et la classe 5, incluent un grand nombre d'emprunts, caractérisés par un préfixe zéro, ainsi, dans ce cas, aucune entrée ne peut être insérée dans la base de données puisque aucun morphème ne correspond au préfixe nominal. De même, dans la classe 5, nous trouvons généralement un préfixe zéro avant les déverbatifs, par exemple ombi 'prière', du verbe kuomba 'prier'; le préfixe de classe 5 ji-se trouve seulement avant la plupart des racines monosyllabiques, par exemple jiwe 'pierre'.

En plus des emprunts, la classe 9/10 contient des noms invariables, historiquement caractérisés par le préfixe nasal N- qui apparaît devant les radicaux nominaux et adjectivaux, et qui subit souvent des changements phonologiques conformément aux règles générales du bantou ; par exemple, le morphème de la classe 9 n- devient ny- devant les radicaux commençant par une voyelle. Les apprenants du swahili qui recherchent des entrées telles que « nyumba, pl. nyumba » ; « ndizi, pl. ndizi » ou « njia, pl. njia » dans le dictionnaire devront avoir une connaissance complète des règles phonologiques bantoues correspondantes et de quelques exemples afin de leur rappeler l'accord grammatical correct selon les changements phonologiques du préfixe n- + consonne : par ex. njia ndefu (*njia nrefu) ; et n- + voyelle : par ex. ndizi nyingi (*ndizi ningi).

En outre, les classes locatives swahili (16, 17, 18) se comportent différemment des autres, et les règles grammaticales qui leur sont applicables ne peuvent pas être facilement représentées dans un système de dictionnaire (voir aussi Toscano et Sewangi 2005: 274-275). Par exemple, le préfixe nominal de la classe 16 pa- n'apparaît qu'avec très peu de noms (par exemple pahala 'lieu'), tandis que le préfixe nominal de la classe 17 (ku-) n'est utilisé que comme accord adjectival et dans les constructions copulatives ; de même, les préfixes locatifs mu- et mw- (cl. 18) n'apparaissent que comme préfixe nominal dans le terme mwahala, qui est souvent utilisé comme forme plurielle de pahala 'lieu' (Bertoncini 2009 : 186).

Certaines classes, encore présentes dans d'autres langues bantoues, ne sont pas productives en swahili, et, bien que nous puissions encore en voir des traces dans la langue, cette information n'est pas transparente à partir de la description dans une entrée de dictionnaire. Par exemple, la classe 11–14 est conventionnellement indiquée avec un trait d'union pour souligner que nous ne traitons pas d'une paire de classes (la classe 14 n'est pas la classe plurielle de 11), mais plutôt de deux classes différentes, à l'origine séparées, et qui se sont fusionnées en une seule dans un développement ultérieur de la langue swahili, tout en restant indépendantes dans d'autres langues bantoues (comme en zoulou ou en xhosa). En swahili, la classe 11 comprend principalement des noms faisant référence à des parties d'une masse (par exemple, unywele 'cheveu'), des objets longs (par exemple, ufunguo 'clé') et des déverbatifs nominaux (par exemple, wimbo 'chanson'). La classe 14 est la classe des noms abstraits (par exemple, utu – humanité) et n'a pas de pluriel, tandis que les noms de la classe 11 ont le pluriel dans la classe 10.

Dans la plupart des cas, les classes de singulier et de pluriel dans le système des noms swahilis sont organisées par paires (par exemple, classe 1 singulier – classe 2 pluriel ; classe 3 singulier – classe 4 pluriel, etc.). Cependant, dans un certain nombre de cas, les noms swahilis peuvent avoir le pluriel dans une classe différente (comme dans le cas des noms de la classe 11–14 qui ont le pluriel dans la classe 10) ou même dans deux classes, par exemple, certains noms swahilis peuvent avoir le pluriel à la fois dans la classe 6 et dans la classe 10 (par exemple, rafiki/rafiki ou rafiki/ marafiki 14). De plus, quelques noms, en particulier des emprunts, sont attribués à la classe 5 ou à la classe 9 dans différents dictionnaires. Par exemple, les mots kamusi 'dictionnaire' ou dawa 'médecine' sont indiqués comme appartenant au cl. 5 dans certains dictionnaires et au cl. 9 dans d'autres.

Ainsi, nous avons montré qu'il existe des problèmes cruciaux dans le transfert des connaissances grammaticales du swahili dans un dictionnaire. Bien qu'il y ait quelques limites, nous avons essayé de surmonter la plupart d'entre elles en créant un dictionnaire en ligne à jour spécialement conçu pour répondre aux besoins des apprenants, comme illustré dans le paragraphe suivant.

## 5. KIU en tant que support d'apprentissage

Puisque l'objectif principal de KIU est de soutenir les étudiants italiens dans leur apprentissage autonome du swahili, il fournit des informations étendues au-delà de ce qui est minimalement nécessaire dans un dictionnaire normal. En effet, on suppose que les dictionnaires pour apprenants (par exemple, voir aussi le dictionnaire swahili-polonais présenté dans Wójtowicz 2016) visent à fournir de l'aide non seulement dans le processus de réception de texte mais aussi dans la production de texte, c'est-à-dire que le dictionnaire n'est pas exclusivement centré sur la traduction. Plutôt, des informations détaillées sur la grammaire ou l'usage lexical et des informations sur les structures morphologiques et syntaxiques sont incluses, afin de soutenir les activités d'apprentissage telles que les exercices de grammaire (exercices répétitifs et compréhension de texte), les traductions et la production/compréhension orale. Le dictionnaire vise également à fournir des informations lexicales mises à jour, c'est-à-dire des emprunts de l'anglais (par exemple skrini 'écran') ou des néologismes tels que ceux liés à la technologie et à l'informatique (par exemple simu ya mkononi, 'téléphone mobile'; tovuti 'site web'; mtandao 'internet') ou ceux liés à la pandémie de COVID-19 (barakoa 'masque', Korona 'virus Corona').

Outre la simple recherche d'un lemme dans l'ordre alphabétique, il est également possible de rechercher des mots italiens dans la traduction d'exemples swahili. Bien que KIU ne soit pas un dictionnaire IT–SWA, cette option de recherche est toujours utile tant pour les étudiants débutants en swahili travaillant sur la production de courts textes ou la traduction de phrases simples que pour les étudiants avancés s'occupant de la production orale et écrite.

Les radicaux grammaticaux (par ex. les possessifs, les démonstratifs) sont également recherchables sous toutes leurs formes fléchies, en fonction de l'accord grammatical de la classe nominale. En ce sens, le dictionnaire offre un soutien fiable aux apprenants du swahili de niveau débutant grâce à des caractéristiques spécifiques des entrées qui aident les utilisateurs à se familiariser avec le système de classes nominales bantoues et ses règles morphologiques et phonologiques. De plus, certaines formes plurielles irrégulières sont entrées immédiatement après les préfixes de classe, et l'utilisateur a la possibilité de rechercher à la fois les mots-vedettes et la forme plurielle complète (par ex. jicho, pl. macho ; uso, pl. nyuso ; ulimi, pl. ndimi).

Cette méthode est très pratique pour les apprenants de niveau débutant qui n'ont pas suffisamment de connaissances en grammaire pour leur permettre d'identifier facilement les formes singulières et plurielle qui portent différents préfixes de nom et sont cachées dans les entrées de la forme singulière (Kiango 2005: 264). Les dérivés, tels que certains verbes étendus, sont insérés comme entrées consultables et liés au verbe de base par un mécanisme de références croisées, montrant les deux côtés du processus de dérivation (dérivé → racine et racine → dérivé) (Wójtowicz 2016: 411). 15 Grâce au système de références croisées, les utilisateurs peuvent également rechercher différentes variantes phonologiques du même mot (par exemple, asante, ahsante; blanketi, blangeti; santuri, senturi).

De plus, afin d'enrichir les outils d'apprentissage et de soutenir les apprenants débutants, la conception du dictionnaire Swahili–Italien mis à jour fournit un outil pour ajouter des commentaires grammaticaux ou des notes d'utilisation lorsque cela est approprié (dictScrap). Cette option permet d'augmenter la qualité de l'information contenue dans l'entrée dans le but de soutenir l'acquisition de règles grammaticales et d'élargir le vocabulaire. Cela est réalisé grâce à l'ajout de ce qui suit.

Indications sur l'accord grammatical correct pour des cas plus complexes : par exemple, l'accord des noms animés des classes non humaines (par exemple, kijana 'jeune homme' cl. 7 ; bibi, cl. 9 'grand-mère, dame') ; l'accord possessif avec les noms animés de la classe 9/10 se référant à des relations proches (par exemple, bibi yangu 'ma grand-mère' : l'accord possessif est en classe 9 et non en classe 1 *bibi wangu), etc.

Notes sur les caractéristiques sémantiques d'un terme afin de désambiguiser les significations et de faciliter le choix approprié ou l'utilisation d'un terme dans les traductions et la production orale et écrite. 16 À cette fin, les explications sémantiques peuvent également être accompagnées d’un certain nombre d’étiquettes indiquant le statut (formel, informel, argot, péjoratif, euphémisme, vulgaire, familier, populaire, etc.); registre (littéraire, familier, populaire, etc.); champ sémantique (biologie; zoologie; militaire; musique; juridique; médecine; religion, etc.); fréquence d’utilisation (commune, rare); sens figuratif ou étendu.

De plus, la terminologie culturelle, faisant référence à des concepts et des choses intraduisibles, peut être soutenue par des images accompagnées d'une définition. La possibilité d'ajouter des images et des descriptions à une entrée est particulièrement utile pour clarifier les termes culturels qui ne peuvent pas être facilement traduits car ils ne font pas partie de la culture italienne, ou dans les cas où la glose ou la définition italienne n'est pas suffisamment exhaustive pour expliquer le concept (par exemple, ugali : « nourriture swahilie typique similaire à la polenta » ; kanga : « textile coloré pour femmes » ; chapati : « pain plat indien sans levain »). Ces informations supplémentaires sont généralement évitées dans les dictionnaires imprimés et ne peuvent pas être incluses en raison de restrictions de taille d'impression.

Enfin, contrairement aux dictionnaires imprimés, les apprenants peuvent également s'appuyer sur des enregistrements audio des prononciations difficiles, par exemple le son 'j' dans le mot jicho ou le son 'gh' dans ghali.

## 6. Notes de fin

1. Voici les principales publications bilingues : Krapf, Swahili English Dictionary (1882) ; Sacleux, Dictionnaire Français–Swahili (1891) et Dictionnaire Swahili–Français (1939) ; Madan, English–Swahili Dictionary (1894) et Swahili–English Dictionary (1903) ; Johnson, A Standard Swahili–English Dictionary (1939) et A Standard English–Swahili Dictionary (1939). Pour plus de détails, voir Chuwa 1996.

2. En 2009, l'Institut a été rebaptisé TATAKI (Taasisi ya Taaluma za Kiswahili — Institut des études swahilies).

3. Some examples are A. Lenselaer, Dictionnaire Swahili–Français (partiellement adapté du Standard Swahili–English Dictionary de Frederick Johnson avec l'autorisation d'Oxford University Press), Karthala, Paris 1983; G. Mertens, Dictionnaire Kiswahili–Français et Français– Kiswahili, Karthala, Paris 2006; K. Legère, Wörterbuch Deutsch–Swahili, Köppe, Cologne 2006; A.I. Kutuzov, Kratkij Suakhili–Russkij i Russko–Suakhili Slovar / Kamusi fupi ya Kiswahili–kirusi na Kirusi–kiswahili, Izdatel'stvo Sovetskaja Enciklopedija, Moscow 1965; B.V. Trivedi, Gujarati–Swahili Shabdapothi (Gujarati–Swahili Dictionary), Mombasa 1955.

4. 'Lakini, wote wawili walikabili magumu katika utumishi wao kwa Mungu' a été traduit par 'Eppure, entrambi/e subirono una grave battuta d'arresto' (Pourtant, les deux ont subi un grave revers), au lieu de 'Eppure, entrambi/e affrontarono difficoltà nel loro servizio a Dio' (Pourtant, les deux ont fait face à des difficultés dans leur service à Dieu). Utumishi dans ce contexte signifie 'servizio, servire (Dio)', c'est-à-dire 'service, to serve (God)'.

5. T.E.I. Text Encoding Initiative : http://www.tei-c.org/index.xml

6. www.lessicafrica.it. Le travail est en cours, et donc le lien n'est pas encore actif. Il sera activé d'ici la fin de l'année 2023.

7. Le projet est financé par le Département d'études asiatiques, africaines et méditerranéennes de l'UniOr et par l'ISMEO (Association internationale d'études méditerranéennes et orientales); voir la page Web de l'UniOr KIU (Kiswahili-Italian-Unior): le dictionnaire swahili en ligne pour les apprenants de langue italienne.

8. À l'exception du radical pronominal H-, suivi de la voyelle et de l'accord, par exemple kitabu h-i-ki 'ce livre', cl. 7 (radical + morphème).

9. Les classes locatives swahilies incluent actuellement uniquement les noms mahala/pahala 'lieu, emplacement' (cl. 16) et le pluriel mwahala (cl. 18).

10. Les derniers préfixes indiqués dans le tableau précèdent généralement des radicaux commençant par des voyelles.

11. Le préfixe original n- (classe 9/10) disparaît souvent ou subit des modifications phonétiques lorsqu'il se trouve avant certains sons initiaux des radicaux bantous, se modifiant en ny- (avant une voyelle) ou m- etc.

12. Classes de diminutifs utilisés dans certaines langues bantoues tanzaniennes et importés dans certaines variétés non standard du swahili parlées dans les régions intérieures.

13. Moyo/mioyo (cl. 3/4) : « cœur » ; moyoni : « dans le cœur » ; -ni est un suffixe locatif qui exprime les relations locatives indiquées en italien par des prépositions, telles que « in/at/from » (cf. Bertoncini Zúbková 2009 : 7).

14. Cfr. Rafiki/rafiki (Bertoncini Zúbková 2009: 30); rafiki/marafiki (BAKITA 2015: 878)

15. Un aspect fondamental des langues bantoues est la possibilité d'étendre la forme de base du verbe (par exemple -penda « aimer »), en ajoutant différents suffixes à la racine, modifiant ainsi le sens (et souvent aussi les caractéristiques morphosyntaxiques) du verbe, par exemple -pend-ana « s'aimer », -pend-wa « être aimé », -pend-elea « préférer », etc.

16. Un système de références croisées est également utilisé pour lier des entrées synonymes, telles que kinywa - mdomo 'bouche'.

## Notes

## 7. Références

Abdulla, A., R. Halme, L. Harjula and M. Pesari-Pajunen. 2002. Swahili-Suomi-Swahili Sanakirja. Helsinki: Suomalaisen Kirjallisuuden Seura.

Aiello, F. and M. Toscano. 2017. On Some Swahili ICT Terms.

Batic, G. and R. Leger (Eds.). 2017 Studia Africana — Papers in Honour of Sergio Baldi: 19-32. Cologne: Rüdiger Köppe Verlag.

BAKITA. 2015. Kamusi Kuu ya Kiswahili. Nairobi/Kampala/Dar es Salaam: Longhorn.

Bennett, P.R. 1986. Grammar in the Lexicon, Two Bantu Cases. Journal of African Languages and Linguistics 8(1): 1-30.

Bertoncini Zúbková, E. 1973. A Tentative Frequency List of Swahili Words. AION 33: 297-363.

Bertoncini Zúbková, E. 1977. Vocabolario swahili–italiano e italiano–swahili. Naples: Opera Universitaria I.U.O.

Bertoncini Zúbková, E. 2009. Kiswahili kwa Furaha. Corso di lingua swahili. Rome: Aracne.

Chuwa, A.R. 1996. Problems in Swahili Lexicography. Lexikos 6: 323-329.

De Schryver, G.-M. 2010. Revolutionizing Bantu Lexicography — A Zulu Case Study. Lexikos 20: 161-201.

Kiango, J.G. 2005. Problems of Citation Forms in Dictionaries of Bantu Languages. Nordic Journal of African Studies 14(3): 255-273.

Kutuzov, A.I. 1965. Kratkij Suakhili–Russkij i Russko–Suakhili Slovar / Kamusi fupi ya Kiswahili–kirusi na Kirusi–Kiswahili. Moscow: Izdatel'stvo Sovetskaja Enciklopedija.

Legère, K. 2006. Wörterbuch Deutsch–Swahili. Cologne: Rüdiger Köppe Verlag.

Lenselaer, A. 1983. Dictionnaire Swahili–Français (partiellement adapté du Standard Swahili–English Dictionary de Frederick Johnson avec l'autorisation d'Oxford University Press). Paris: Karthala.

Martini, G. 2016. Dizionario swahili. Swahili–italiano, italiano–swahili. Milan: Hoepli.

Merlo Pick, V. 1961. Vocabolario kiswahili–italiano e italiano–kiswahili. Turin: EMI.

Mertens, G. 2006. Dictionnaire Kiswahili–Français et Français– Kiswahili. Paris: Karthala.

Prinsloo, D.J. 2009. Current Lexicography Practice in Bantu with Specific Reference to the Oxford Northern Sotho School Dictionary. International Journal of Lexicography 22(2): 151-178.

Sewangi, S. 2007. Uundaji wa Istilahi za Kiswahili Kileksikografia na Athari zake. Nordic Journal of African Studies 16(3): 333-344.

Toscano, M. 2004. Dizionario swahili. Swahili–italiano, italiano–swahili. Milan: Vallardi.

Toscano, M. and S. Sewangi. 2005. Discovering Usage Patterns for the Swahili amba- Relative Forms cl. 16, 17, 18: Using Corpus Data to Support Autonomous Learning of Kiswahili by Italian Speakers. Nordic Journal of African Studies 14(3): 274-317.

Tramutoli, R. 2018. Kamusi ya isimu Kiswahili–Kiitaliano. Dar es Salaam: TUKI.

Wójtowicz, B. (Ed.). 2003. Studencki Słownik Suahilijsko–Polski. Available online at https://www.mimuw.edu.pl/~jsbien/BW/SSSP/SSSP.pdf.

Wójtowicz, B. 2016. Learner Features in a New Corpus-based Swahili Dictionary. Lexikos 26: 402-415.

Wójtowicz, B. and P. Bański. 2012. Swahili Lexicography in Poland: Its History and Immediate Future. Studies in African Languages and Cultures 46: 59-72.
