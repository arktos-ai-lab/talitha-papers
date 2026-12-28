> Machine translation (fr) of "Corpus-driven Bantu Lexicography Part 1: Organic Corpus Building for Lusoga" by Gilles-Maurice de Schryver, Minah Nabirye, https://lexikos.journals.ac.za/pub/article/view/1457, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Lexicographie bantoue basée sur le corpus Partie 1 : Construction organique de corpus pour le lusoga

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

Cet article est le premier d'une trilogie qui traite de la lexicographie des langues bantoues basée sur les corpus, illustrée par le cas du Lusoga. L'accent est mis ici sur la construction d'un corpus dit « organique » à partir de zéro, tandis que les deux prochains épisodes traiteront de l'utilisation de ce corpus aux niveaux macrostructurel et microstructurel, respectivement. Il n’existe pas beaucoup de descriptions détaillées des efforts de construction de corpus pour les langues bantoues, de sorte que chaque étape est discutée en détail, en accordant une attention particulière aux paramètres à prendre en compte, tout en ne perdant pas de vue la nécessité de consigner les métadonnées.

## Mots-clés

BANTU, LUSOGA, CONSTRUCTION DE CORPUS, CORPUS ORGANIQUE, ORAL, ÉCRIT, SOURCE, PÉRIODE, GENRE, SUJET, MÉTADONNÉE

Obufunze: Omutengeso gw'eitu ogukozesebwa mu namawanika w'ennimi dha Bantu. Ekitundu 1: Okuzimba namukyukilo w'eitu ly'Olusoga. Olupapula luno n'olusooka ku isatu edhinaayogela ku musomo gw'omutengeso gw'eitu ogukozesebwa mu namawanika w'ennimi dha Bantu nga gulaga omulimu ogw'akolebwa ku Lusoga. Mu lupapula luno, eisila lili ku nzimba ya itu namukyukilo okuva ku ntandiiko. Ebitundu ebinaaba mu lupapula olw'okubili n'olw'okusatu biidha kugema ku nkozesa ya itu lino ku isa ly'omutindiigo ogw'ebizimbibwa mu mutegeko n'eisa elilaga eitu lino mu mwoleko ogw'azimbibwa mu mutindiigo n'engeli omusingi ogulimu bwe gulagibwa mu iwanika. Mu nnimi dha Bantu, emilimu egilaga omusingi guno tigitela kuwandiikibwaku mu butongole okusobola okumanhisa abo abayinza okuba nga bagasibwa. Kale buli kitundu ekiteesebwaku mu nnambika eli mu mpapula eisatu dhino kitoolayo buli kanhomelo ka bukodyo n'emitendela egy'agobelebwa ela gy'akozesebwa mu kusenvula omulimu gw'okuzimba omutimbo gw'ekyebungo ky'olulimi Olusoga gwonagwona.

Ebigambo ebikulu: BANTU, LUSOGA, OKUZIMBA EITU, EITU NAMUKYUKILO, ENDHOGELA, EMPANDIIKA, OBUVO, EKISEELA, ENNAMBIKA, EKINHUMYO, OMUTIMBO GW'EKYEBUNGO

## 1. Objectif de la présente étude

Dans cet article, nous souhaitons montrer comment un corpus électronique pour une langue bantoue, en particulier une langue bantoue sous-ressourcée, peut être assemblé à partir de zéro. Nous avons en tête des applications lexicographiques, mais de tels corpus peuvent aussi être utilisés (et ont été utilisés avec succès) pour des études linguistiques de corpus bantous plus généralement. Alors que les corpus bantous ont été construits depuis environ deux décennies maintenant, les descriptions explicites de leur composition sont rares dans la littérature. Par exemple, dans sa thèse de maîtrise, de Schryver (1999: 103-117) consacre environ 14 pages à la conception, la structure, le contenu et la collecte de textes d'un corpus de 300 000 mots en Cilubà, mais à ce jour cette étude reste inédite. En ce qui concerne les descriptions des corpus qui ont été assemblés pour les langues bantoues sud-africaines, celles-ci font généralement moins d'une page de long (de Schryver et Prinsloo 2000). D'autre part, des tests de stabilité des corpus ont été réalisés pour les langues bantoues sud-africaines (Prinsloo et de Schryver 2001, Prinsloo 2015), ainsi que des tentatives de construction de corpus multilingues et d'extraction de données multilingues (de Schryver 2002, Prinsloo et de Schryver 2005). Les articles scientifiques sur les corpus zimbabwéens construits sous l'égide d'ALLEX/ALRI tendent à se concentrer sur des sujets spécifiques, tels que les problèmes d'étiquetage pour un corpus Shona (Chabata 2000) ou les considérations sociolinguistiques, politiques et économiques qui influencent le contenu d'un corpus de Ndebele zimbabwéen (Hadebe 2002). Même la dernière version du très utilisé corpus Helsinki de Swahili n'est pas accompagnée d'une description appropriée (Hurskainen 2016).

Les seules exceptions à ce schéma semblent être les corpus construits pour mener des études de linguistique de corpus à BantUGent (c'est-à-dire le Centre d'études bantoues de l'UGent) où, par exemple, les thèses de Mberamihigo (2014), Nshemezimana (2016) et Misago (2018) décrivent les divers corpus Kirundi construits, ou où la thèse de Kawalya (2017) décrit le corpus Luganda qu'il a utilisé pour son étude. La construction d'un corpus Lingála peut être trouvée dans la thèse de Sene-Mongaba (2013), retravaillée et élargie sous la forme de Sene-Mongaba (2015). Notre effort (Nabirye 2016), sur lequel repose l'étude de cas Lusoga présentée ci-dessous, est également le résultat de recherches doctorales menées à BantUGent.

En ce qui concerne les efforts de constitution de corpus pour Lusoga, une seule étude exploratoire est apparue à ce jour (Nabirye et de Schryver 2011). Dans cette étude, l'accent principal était mis sur les problèmes d'écriture auxquels le constructeur de corpus est confronté lors de la transcription de matériel oral et les implications pour le lexicographe de corpus lorsque les données sont extraites d'un tel corpus. En revanche, l'intérêt particulier de la présente étude portera sur les paramètres/axes qui peuvent être utilisés pour caractériser la composition d'un corpus de langue bantoue, ceux-ci étant, en plus de l'oral vs. de l'écrit, également la distribution des sources, des périodes, des genres et des sujets. Les questions orthographiques ne seront que brièvement rappelées ici. De plus, la valeur d'une documentation détaillée du corpus sera exemplifiée ; cela sera fait au moyen de l'inclusion et de la référence à un addendum complet. Les logiciels de requête de corpus seront mentionnés en passant.

## 2. La langue Lusoga et les publications en Lusoga

Le lusoga est une langue bantoue des Grands Lacs largement non documentée classée comme JE16 (Guthrie 1948, Maho 2009). Selon le Bureau ougandais des statistiques, 2 062 920 personnes se sont identifiées comme Basoga en 2002 (UBOS 2006 : 12), un chiffre qui a augmenté de près de moitié pour atteindre 2 960 890 en 2014 (UBOS 2016 : 71). Tout en reconnaissant immédiatement que toutes les personnes qui prétendent être Basoga ne parlent pas nécessairement 'Lusoga', quelle qu'en soit la définition, 1 il faut quand même se rendre compte que plusieurs millions de personnes parlent actuellement Lusoga, dont environ deux millions sont monolingues. Bien qu'il puisse surprendre qu'une langue comptant jusqu'à trois millions de locuteurs puisse être largement non documentée, il convient de rappeler qu'il existe même des langues en voie de disparition avec des millions de locuteurs (Adelaar 2014).

Lusoga a d'abord été réduit à l'écriture vers la fin du 19ème siècle, comme l'a souligné Condon il y a un siècle:

Les Basoga Batamba n'avaient pas de caractères écrits. Il n'existe pas non plus d'écritures sur les rochers ou de caractères picturaux. Selon les rapports des autochtones — et j'entends par là des autochtones d'un âge avancé — il n'y a jamais eu, autant qu'ils s'en souviennent, aucun moyen de consigner leurs énoncés verbaux. Tous les messages d'un chef à un autre étaient confiés à un homme digne de confiance, qui apprenait la communication par cœur et transmettait ainsi le message de bouche à oreille. Ce n'est que dans les 15 dernières années que la langue de ce peuple a été mise sous forme de livre. (Condon 1911: 368)

Les toutes premières données linguistiques pour le Lusoga peuvent être trouvées dans les 'vocabulaires' inclus dans Johnston (1902: 980-991) ainsi que dans Condon (1911). Cependant, nous n’avons trouvé aucune preuve suggérant que Lusoga ait été sérieusement documenté avant les années 1960. La référence la plus ancienne découverte jusqu'à présent avec un focus exclusif sur le Lusoga est l'orthographe de Byandala (1963). Ce livret a été suivi par la documentation des proverbes et des énigmes de Lusoga dans Lyavala-Lwanga (1967, 1969). Il n'existe aucune trace de documents lusoga produits au cours des années 1970 ou des années 1980. L'écriture sur et en Lusoga a repris dans les années 1990. La première publication en Lusoga de cette période était la deuxième version de l'orthographe Lusoga : Kajolya (1990). Elle a été suivie par deux tentatives de publication d'un journal, qui ont échoué peu après : Kodh'eyo (1997–98) et Ndimugezi (1998–99). À partir de la fin des années 1990 et du début des années 2000, la principale production en Lusoga provient du Cultural Research Centre (CRC), un organisme religieux basé à Jinja (par exemple, CRC 1998a, 1999a, b, c, d, e, f, g, h, 2000a, b, 2002, 2005a, Kaluuba et al. 2010, CRC 2011). 2 De plus, un écrivain très prolifique est Gulere qui, entre autres, a auto-publié dix livres d'histoires pour enfants, qu'il a placés en ligne à divers endroits, à divers moments et dans divers formats (Gulere 2011a, b, c, d, e, f, g, h, i, j). Gulere a également auto-publié deux traductions, l'une d'Antigone, une tragédie du dramaturge grec antique Sophocle de 441 av. J.-C. (Gulere 2007a), une autre de The Bride, une pièce en anglais de l'Ougandais Austin L. Bukenya de 1987 (Gulere 2007b). 3 Enfin, un premier roman a maintenant été publié en Lusoga, écrit par Kuunya (2011a).

## 3. Construction d'un corpus pour le Lusoga

## 3.1 Vers un corpus de lusoga organique (mais structuré), généraliste et synchronique

Les bases de la construction de corpus pour les langues bantoues ont été décrites par de Schryver et Prinsloo (2000). Les deux concepts importants qui s'appliquent également à la construction de notre corpus Lusoga sont ceux d'un 'corpus organique' et ceux d'un 'corpus structuré'. Un 'corpus organique' a été défini par Atkins, Clear et Ostler comme suit :

[...] un corpus peut être considéré comme organique, et doit être autorisé à grandir et à vivre s’il doit refléter une langue vivante et croissante. [...] Afin d'approcher un corpus 'équilibré', il est pratique d'adopter une méthode d'approximations successives. D'abord, le constructeur de corpus tente de créer un corpus représentatif. Ensuite, ce corpus est utilisé et analysé et ses forces et ses faiblesses sont identifiées et rapportées. À la lumière de cette expérience et de cette rétroaction, le corpus est enrichi par l’ajout ou la suppression de matériel et le cycle se répète continuellement. [...] Au cours de nos dix années d'expérience dans l'analyse de corpus à des fins lexicographiques, nous avons constaté que tout corpus — aussi « déséquilibré » soit-il — est une source d'information et même d'inspiration. Savoir que votre corpus est déséquilibré est ce qui compte. (Atkins et al. 1992: 1, 4, 6)

De Schryver et Prinsloo relient cela à ce qu'ils appellent un « corpus structuré » comme suit :

Formulé différemment, c'est la tâche de tout compilateur de corpus de tenter d'assembler un corpus représentatif pour son / ses besoins spécifiques. Les ajouts et suppressions ultérieurs de sections doivent être considérés comme une activité d'équilibrage pour corriger les faiblesses initiales, mais plus important encore, pour tenir compte de et suivre une langue vivante en croissance. En tant que tel, il n'existe pas de « le » corpus d'une langue (ou variété linguistique) donnée. Au contraire, à un moment donné, on sélectionne un certain nombre de textes parmi la gamme de textes électroniques disponibles (qui peuvent ou non être regroupés en sous-corpora), et on utilise 'un' corpus pour la recherche spécifique que l'on souhaite poursuivre. L'exigence minimale pour tout corpus organique est donc que le(s) compilateur(s) de corpus aura (ont) tenté de mettre une certaine structure dans l'assemblage de la gamme de textes électroniques. Dans ce cadre, toute première tentative de compilation d'un corpus organique aboutira au moins à un corpus structuré. (de Schryver et Prinsloo 2000: 92)

Notre corpus Lusoga est à la fois structuré et organique. Dans l'ensemble, l'organicité signifie que la taille globale a augmenté et diminué au fil des ans.

La construction de corpus pour les langues bantoues est toujours légèrement opportuniste, en ce sens que l'on ajoute le peu de matériel écrit existant dont on peut disposer, sauf lorsqu'un déséquilibre sérieux en résulte. En d'autres termes, pour commencer, on se contente souvent d'un « corpus imparfait », qui est ensuite modifié plus tard, lorsque des données « meilleures » deviennent disponibles. Au-delà de cet exercice d'équilibre, le corpus utilisé doit toujours tenter d'être représentatif de la population qui fait l'objet de la description ou de la recherche prévue. Pour un corpus de langue générale, le but est par conséquent d'acquérir autant de genres différents que possible, qui traitent d'une gamme de sujets aussi large que possible. Le matériel écrit existant pour toutes les langues bantoues sauf quelques-unes est malheureusement biaisé à cet égard. La plupart sont le résultat d'activités missionnaires (modernes), de sorte que le genre des documents bibliques tend à être surreprésenté dans de nombreux corpus bantous. Inversement, pour les langues bantoues disposant d'une présence médiatique en ligne variée, vibrante et en cours, le genre Journalisme peut être surreprésenté, et au sein de celui-ci, des sujets tels que le Sport et la Politique. Bien sûr, lorsque l'objectif est de décrire les caractéristiques des œuvres bibliques ou des textes journalistiques, alors de tels types de corpus peuvent effectivement être « représentatifs », et lorsque plusieurs sources ont été échantillonnées de manière égale, ces corpus peuvent également être « équilibrés ». Mais si le but est de décrire la langue générale, alors un effort doit être fait pour atteindre la représentativité et l'équilibre d'une autre manière. C'est ici que le matériel trouvé dans la composante orale d'un corpus peut apporter une solution, comme ce fut le cas pour notre corpus Lusoga (cf. infra, §3.5.1).

Un autre point important concerne la période couverte par un corpus bantou. Dans tous les cas, sauf quelques-uns, ce sera 'le présent', ce présent pouvant éventuellement remonter à un certain nombre de décennies, au maximum un demi-siècle. Bien que des tentatives soient faites pour construire des corpus bantous avec des profondeurs temporelles d’au moins un demi-siècle jusqu’à un siècle – comme pour le zoulou (de Schryver et Gauton 2002), le kirundi (Mberamihigo et al. 2016) et le luganda (Kawalya et al. 2018) – le seul corpus bantou contenant des quantités substantielles de données diachroniques qui a été construit (et utilisé) 4 est l’ensemble de corpora pour le groupe de langues Kikongo, dont certaines parties ont jusqu’à quatre siècles, tandis que d’autres remontent à environ 250 ans (Bostoen et de Schryver 2015). Pour le lusoga, l'objectif a toujours été de construire un corpus synchronique couvrant la langue générale. Le matériel datant de plus de quelques décennies est en tout cas extrêmement rare pour Lusoga (cf. supra, §2). Lorsqu'elle était disponible, elle a néanmoins été incluse dans une tentative d'élargir la gamme de genres/thèmes.

## 3.2 Le corpus Lusoga de 0,5 million de mots

Un premier corpus Lusoga, d'environ un demi-million de mots, a été construit dans le cadre de la recherche menant à une thèse de maîtrise. Sa composition est celle indiquée dans le tableau 1 (adapté à partir de Nabirye (2008: 70)).

Tableau 1 : Répartition par genre dans le corpus Lusoga de 0,5 million

p05-01.png

## 3.3 Le corpus Lusoga de 0,9 million de mots

Pour une étude du nom en lusoga fondée sur corpus (de Schryver et Nabirye 2010), le « corpus du mémoire de master » en lusoga a été complété par le texte intégral de l'Eiwanika ly'Olusoga (Nabirye 2009), qui est un dictionnaire monolingue en lusoga compilé sans l'utilisation d'un corpus. Le raisonnement à l'époque était que puisque les phrases d'exemple de ce dictionnaire étaient le résultat d'un travail de terrain original, elles pouvaient tout aussi bien faire partie d'un corpus Lusoga. Un certain nombre de rapports rédigés en lusoga (par les chefs de clan Busoga, le secteur privé, le milieu universitaire, etc.) ont également été ajoutés, tout comme l'impulsion initiale pour une véritable partie orale du corpus lusoga (c'est-à-dire les premières transcriptions de conversations, d'entretiens et de chansons). La composition de ce corpus « de noms lusoga » est présentée dans le Tableau 2 (tiré de de Schryver et Nabirye (2010 : 100)).

Tableau 2 : Répartition par genre dans le corpus Lusoga de 0,9 million

p06-01.png

Cette version du corpus Lusoga contenait environ 870 000 mots (tokens) et environ 150 000 mots orthographiquement différents (types). Non seulement les transcriptions de conversations, d'interviews et de chansons, mais aussi les exemples de dictionnaires (près d'un tiers du total) pourraient être considérés comme des réductions de données parlées au texte; les autres genres étant des textes écrits dès le début. On peut déduire du tableau 3 (également tiré de Schryver et Nabirye (2010: 100)) que la plupart des sources sont récentes à très récentes, avec plus de 98 % produites au cours des deux dernières décennies.

Tableau 3 : Répartition par période dans le corpus Lusoga de 0,9 million

p06-02.png

## 3.4 Le corpus Lusoga de 1,1 million de mots

Suite à l'étude des noms en Lusoga, et avec l'acquisition de plus de données pour compenser cela, les données du dictionnaire ont de nouveau été supprimées du corpus Lusoga. Bien que basées sur la production de langage naturel, les exemples du dictionnaire manquaient du contexte original et avaient, en tout cas, été 'sélectionnés' pour leur valeur pédagogique. En tant que tels, ils n'avaient pas leur place dans un corpus textuel approprié, c'est-à-dire un corpus qui consiste en de grandes sections de texte libre et continu. Au lieu de cela, la section orale symbolique d'environ 6 000 tokens dans le 'corpus de noms' Lusoga a été agrandie à bien plus de 400 000 tokens. En outre, divers textes traduits de l’anglais, ainsi que du matériel lusoga né numérique, ont également été ajoutés, afin d’obtenir le corpus qui a été utilisé pour l’étude des problèmes d’écriture dans un corpus lusoga (Nabirye et de Schryver 2011). La composition de ce nouveau corpus est présentée dans le tableau 4 (adapté de Nabirye et de Schryver (2011: 123)).

Tableau 4 : Répartition par genre dans le corpus Lusoga de 1,1 million

p07-01.png

Ce corpus Lusoga de 1,1 million de mots sur les problèmes d'écriture — tout comme le corpus Lusoga de 0,9 million de mots sur les noms qui l'a précédé et le corpus Lusoga de 0,5 million de mots sur le mémoire de master qui l'a encore précédé — n'était annoté pour aucune caractéristique linguistique. En tant que tels, ces corpus n’ont pas été étiquetés pour les parties du discours, ni lemmatisés. Ils sont connus sous le nom de 'corpus bruts'.

## 3.5 Le corpus Lusoga de 1,7 million de mots

La dernière itération du corpus Lusoga dépasse les 1 700 000 tokens et compte environ 200 000 types. Les différents fichiers texte du corpus de problèmes d'écriture Lusoga de 1,1 million de mots ont été nettoyés, réassemblés et renommés. De nouveaux documents ont été ajoutés pour chaque genre, sauf le journalisme. Pour ce dernier, cependant, toutes les coupures de journaux ont été retravaillées avec un meilleur logiciel (cf. infra, §3.5.2). C'est cette version du corpus Lusoga que nous allons maintenant étudier en détail.

## 3.5.1 Distribution orale vs. écrite

En contraste avec le corpus Lusoga de 0,5 million, qui ne contenait aucun texte transcrit, et celui de 0,9 million avec seulement 5 716 tokens de ce type, un effort majeur dans la construction du corpus Lusoga de 1,7 million a été consacré à l'expansion de la composante orale encore davantage par rapport au corpus Lusoga de 1,1 million. Alors que le modèle de tous les corpus modernes, le corpus britannique de 100 millions de mots (BNC 1994–2018), a fixé comme norme, pour les corpus de langue générale, de contenir 10 % de matériel parlé contre 90 % de matériel écrit (Rundell et Stock 1992 : 46), nous avons réussi à tripler cette répartition conventionnelle de la partie parlée dans le total. Au total, 216 fichiers audio ont été transcrits, ce qui représente bien plus d’un demi-million de jetons, comme le montre le tableau 5, ce qui correspond à 31 % du corpus total, illustré graphiquement à la figure 1.

Tableau 5: Statistiques pour la distribution orale vs. écrite dans le corpus Lusoga de 1,7 million de mots

p08-01.png

p08-02.png

Figure 1: Diagramme circulaire montrant la distribution orale vs écrite dans le corpus Lusoga de 1,7 million de mots

Il n’y a rien de magique à atteindre plus d’un demi-million de mots de données parlées, 5 ni à atteindre une division d’un tiers pour les données orales contre deux tiers pour les données écrites, mais pour une langue qui à ce jour est principalement une langue orale, cela semblait simplement une nécessité afin de s’assurer que toutes les explications tirées de ce corpus reflèteraient également l’usage réel de la langue. La composante orale est suffisamment importante pour figurer dans chaque écran rempli de lignes de concordance, où le matériel oral et écrit est instantanément juxtaposé et peut être comparé pour s'assurer qu'il n'y a pas de différences entre l'usage du langage oral et écrit qui devraient être signalées.

Ce qui est vrai, c'est qu'il y a un aspect addictif à la construction de corpus, donc un objectif a été fixé pour atteindre environ '100 heures d'audio'. En effet, les 541 129 jetons de matériel transcrit correspondent exactement à 98 heures, 42 minutes et 38 secondes de fichiers audio. La transcription d’une demi-heure d’audio prenait en moyenne deux heures, ce qui signifie que 400 heures ont été nécessaires pour toutes les transcriptions (sans compter le travail sur le terrain et les heures passées à enregistrer en premier lieu, ni les nombreuses heures pour recueillir et consigner toutes les métadonnées et les formulaires de consentement). Les types d'enregistrements audio enregistrés et transcrits sont variés et comprennent des chansons modernes et traditionnelles, des émissions de radio, des cérémonies traditionnelles (telles qu'elles sont actuellement pratiquées), des réunions d'affaires, des entrevues et des dialogues.

## 3.5.2 Répartition des sources

La majeure partie de la partie écrite du corpus Lusoga de 1,7 million de mots a été assemblée par la numérisation de plus ou moins chaque œuvre, jusqu’à chaque extrait, jamais écrite et publiée en Lusoga, que ce soit commercialement ou produite comme littérature grise. Au total, 85 sources ont été numérisées en haute résolution, après quoi l’outil de reconnaissance optique de caractères (OCR) d’OmniPage (1995–2018) a été utilisé pour transformer les images en textes lisibles par machine. 6 Ces 85 sources représentaient environ 670 000 jetons. L'OCR a également été utilisé pour re-numériser de grandes parties des deux journaux Lusoga éphémères : Kodh'eyo: Busoga etebenkere (Kodh'eyo 1997–98) et Ndimugezi n'omukobere: The factfinder (Ndimugezi 1998–99). En raison de la mauvaise qualité de l'impression de ces journaux, la sortie OCR a nécessité un nettoyage substantiel. Le résultat a été d'environ 200 000 jetons d'articles de journaux. 62 fichiers supplémentaires ont été obtenus électroniquement. Ceux-ci comprenaient des œuvres auto-publiées trouvées sur Internet, des documents non publiés de la part d'amis, des communications privées par e-mail et des listes de diffusion, des traductions en Lusoga prises sur des sites web gouvernementaux, d'ONG et commerciaux, ainsi que certains documents religieux trouvés en ligne. Tous ces textes ensemble représentaient environ 260 000 tokens. Les traductions que nous avions nous-mêmes réalisées au fil des ans, 15 d'entre elles, ont également été ajoutées, contribuant à hauteur de 25 000 tokens supplémentaires, ainsi que certains de nos propres écrits, six textes avec seulement 2 500 tokens. Le reste était constitué d'images de textes en basse résolution trouvées en ligne, ainsi que d'un seul document manuscrit, qui ont tous été retapés, ajoutant 25 000 tokens supplémentaires.

Un aperçu de ces diverses sources peut être vu dans le Tableau 6. Pour une langue comme le Lusoga, majoritairement non documentée et orale, nous devons admettre que nous n'avons jamais espéré pouvoir atteindre près de 1,2 million de tokens de matériel qui avait été écrit d'une manière ou d'une autre. Étendre l'effort de construction du corpus au-delà des transcriptions et de l'OCR plus évidentes, comme on le voit dans les cinq derniers points du Tableau 6, a clairement aidé à cet égard (et a en effet abouti à environ un quart des données écrites).

Tableau 6: Statistiques pour la distribution des sources dans le corpus de Lusoga de 1,7 million

p10-01.png

## 3.5.3 Répartition des périodes

Comme on peut le voir dans les données présentées dans le Tableau 7 et le graphique à barres montré dans la Figure 2, le corpus Lusoga de 1,7 million de mots est essentiellement un corpus synchronique avec une profondeur temporelle d'un peu plus de 20 ans.

Tableau 7: Statistiques pour la distribution des périodes dans le corpus Lusoga de 1,7 million de mots

p10-02.png

Seuls quatre fichiers représentent les années 1940, 1960 et 1980. 7 Les années 1990 et 2000 sont représentées à parts égales, avec environ 400 000 tokens chacune, tandis que les années 2010 (et seulement jusqu'en août 2013 à ce moment-là) sont représentées par pas moins de 850 000 tokens. Bien que chacune des deux dernières périodes et la présente couvrent à la fois le matériel oral et écrit, jusqu'à 70% des transcriptions concernent des données orales des années 2010, ce qui est la principale raison pour laquelle les années 2010 contiennent plus de matériel que toute autre période. Une autre est la vague d'abécédaires qui ont été produits dans les années 2010, à la suite de la reconnaissance du Lusoga en tant que moyen d'enseignement en 2005 (NCDC 2006 : 5).

p11-01.png

Figure 2: Diagramme à barres montrant la distribution des périodes dans le corpus Lusoga de 1,7 million de mots

## 3.5.4 Répartition des genres

Les 391 fichiers du corpus Lusoga de 1,7 million ont également été regroupés en 12 genres largement définis, tels que résumés dans le tableau 8 et illustrés graphiquement dans la figure 3. Trois genres dominent, constituant plus de la moitié du corpus : les documents bibliques (23% des jetons), 8 Littérature (16%) et les talk-shows radiophoniques (15%). Le journalisme (12%) et les e-mails (9%) sont également importants. Chacun des cinq genres suivants contient environ un vingtième (5 %) du corpus total : les documents de politique, les entrevues, les chansons, les célébrations et les documents académiques. Les newsletters et les publicités représentent chacun moins de 1 % du total.

Tableau 8 : Statistiques sur la répartition des genres dans le corpus Lusoga de 1,7 million

p11-02.png

p12-01.png

Figure 3 : Diagramme circulaire montrant la répartition des genres dans le corpus Lusoga de 1,7 million d'éléments

## 3.5.5 Répartition des sujets

Les différents fichiers du corpus Lusoga ont également été regroupés en 18 thèmes largement définis. Pour ce faire, des sujets connexes ont été regroupés, tels que:

## Santé :

⎯ Planification de la santé

⎯ Maladie & mort

⎯ Gestion de la santé rurale

⎯ Médecine traditionnelle

⎯ Fléau du SIDA

⎯ Éducation en matière de soins oculaires ...

## Source d'inspiration :

- ⎯ Estime de soi

⎯ Allégresse

- ⎯ Activité d'hommage

⎯ Message d'espoir

⎯ Cérémonie de remise des diplômes ...

Même si une division stricte entre genre et sujet n'est pas toujours possible, et même si certains fichiers traitent effectivement de divers sujets, les données présentées dans le Tableau 9 peuvent être considérées comme une bonne approximation des sujets réels couverts dans le corpus.

Alors qu'un quart du corpus en Lusoga traite de la Religion, l'inverse signifie également que trois quarts ne le font pas, ce qui est acceptable étant donné le biais habituel dans les corpus de langues bantoues. Le sujet Réseautage couvre en réalité des éléments aussi variés que des textes de journaux, des messages de listes de diffusion, des chansons sur le réseautage, et même des publicités. Les autres étiquettes de sujets sont auto-explicatives. Les données sont présentées graphiquement dans la Figure 4.

Tableau 9 : Statistiques sur la distribution des sujets dans le corpus Lusoga de 1,7 million

p13-01.png

Bien que les pourcentages de chacun des sujets définis de manière large, tels qu'ils apparaissent dans la Figure 4, ne reflètent peut-être pas l'allocation réelle à chacun de ces sujets dans la manière dont le Lusoga est utilisé quotidiennement par des millions de locuteurs à Busoga, ce qui est relativement certain, c'est que la couverture de la gamme et de la variation est plutôt large dans le corpus Lusoga de 1,7 million de mots.

p13-02.png

Figure 4 : Diagramme circulaire montrant la répartition des sujets dans le corpus de Lusoga de 1,7 million

## 3.5.6 L’orthographe dans le corpus

Il est important d'observer à ce stade que les différentes orthographes telles que vues dans les sources écrites originales ont été laissées intactes. À quelques exceptions près, il n’y a pas de marquage tonal dans le corpus.

Cela implique que le nombre indiqué de types (c'est-à-dire les mots orthographiquement uniques) est toujours légèrement gonflé par rapport à un corpus dans lequel l'orthographe aurait été homogénéisée. Travailler avec un corpus qui contient différentes orthographes pour certains des mêmes mots n'est pas un obstacle insurmontable; cela signifie seulement que l'on a affaire à un certain bruit (également réparti) en ce qui concerne les comptes de types; les comptes de jetons, cependant, sont (la plupart du temps) corrects.

Bien qu'un certain nombre de guides d'orthographe Lusoga existent, on doit conclure qu'ils n'ont pas eu beaucoup d'impact pour aider les différents auteurs à uniformiser leur écriture en Lusoga. Mais alors, la majorité des textes qui sont maintenant dans le corpus n'étaient pas nécessairement destinés à un usage formel, de sorte que leurs auteurs n'ont pas adhéré à une application stricte des règles orthographiques. Par exemple, les livres de prières bibliques sont des documents internes qui ne sont employés que pour les besoins de l'enseignement religieux. Les différentes nouvelles et le roman de Lusoga ont tous été produits de manière informelle et sont écrits dans un style que les auteurs jugent le plus approprié au moment de l'écriture. Les courriers électroniques et les textes de sites Web en lusoga montrent une utilisation sévèrement non réglementée du lusoga écrit. De plus, le type de Lusoga écrit trouvé dans cette catégorie de sources est souvent mélangé avec l'anglais. En outre, le Lusoga emprunte des sons aux langues voisines, comme la nasale palatale [ɲ] qui n'est pas un son indigène du Lusoga. On remarque également un passage entre l'approximante labio-vélaire voisée [w] et la fricative vélaire [Ɣ] ; et le fait que les sons dentaux Lusoga sont relégués à des sons alvéolaires voisins (plus faciles à prononcer pour les non-natifs). Le plus marquant est une discussion en cours sur la question de savoir si le Lusoga possède vraiment une vibrante roulée [r], seulement une battue [ſ], ou ni l'un ni l'autre — ce qui entraîne des utilisations incohérentes de /r/ et /l/ dans l'orthographe. 10

Des exemples de problèmes orthographiques dans l'écriture de Lusoga sont montrés dans les exemples (1) et (2). (Pour les abréviations dans les gloses, voir les explications à la fin.)

(1) enhyandhula au lieu de ennhandhula 'introduction' okuhwunga au lieu de okuwunga 'attraper un objet en l'air' cyatulirwa au lieu de kyatulilwa 'il est prononcé/parlé' [File ID: KiyinKbi | W · Literature · Language · 1969]

(2) a. Me Enterprise development oyinza okufuna bakakensa [...] me... o-yinza oku-fun-a ba-kakensa CON... SM<sub>2SG</sub>-can 15-get-FV 2-expert Mais pour le développement d'entreprise, vous pouvez obtenir des experts [...] [ID de fichier: Mail1306 | W · E-mails · Mise en réseau · 2013]

p15-01.png

Dans les exemples de (1), l'auteur a décidé d'écrire la nasale dentale comme /nhy/, l'approximante labio-vélaire voisée comme /hw/, et l'occlusive palatale sourde comme /c/, ainsi que de faire des distinctions dans l'écriture de la vibrante roulée après /i, e/ et de la battue latérale après /u/ et /a/. Les problèmes orthographiques observés dans des exemples de cette nature semblent découler d'un besoin d'utiliser une orthographe inspirée de la phonétique. De telles interprétations orthographiques peuvent simplement être des improvisations idiosyncratiques faites en l'absence d'une description phonétique (et populaire) appropriée des sons du Lusoga.

D'autre part, les exemples dans (2) reflètent un utilisateur qui alterne continuellement de code et qui omet quelques formes grammaticales de base dans le système d'écriture. Cela est probablement dû à l'ignorance ou au manque d'une base adéquate dans l'écriture Lusoga.

Le type de problèmes observés dans les deux exemples peut être généralisé comme se produisant assez souvent dans les textes écrits informels inclus dans le corpus. Bien que l'orthographe des textes d'origine ait été laissée intacte, des erreurs de reconnaissance pourraient avoir été introduites lors du processus d'OCR, certaines des lettres étant illisibles par la machine et interprétées différemment, même si nous avons fait de notre mieux pour lire le matériel OCRisé.

Il est également probable que certaines 'erreurs' aient été introduites lors du processus de transcription : bien que nous ayons tenté de l'éviter, il y avait une tendance à 'sur-corriger' les sections mal prononcées et les hésitations, car le but de nos efforts de constitution de corpus n'est pas d'utiliser le matériel pour, par exemple, des études sociolinguistiques détaillées sur l'alternance des tours de parole, mais d'utiliser le matériel pour découvrir la langue telle qu'elle était destinée à être (Hanks 2012 : 416). 11

Nous sommes convaincus que ces « incohérences » et ces « erreurs » n’ont pas obscurci les usages appropriés de Lusoga.

## 3.5.7 Interrogation du corpus

Les 391 fichiers du corpus Lusoga de 1,7 million sont stockés sous forme de fichiers texte bruts, et à ce titre ce corpus Lusoga de 1,7 million est également un 'corpus brut'. Les corpus bruts peuvent être recherchés avec succès en utilisant un logiciel de requête de corpus standard tel que WordSmith Tools (Scott 1996-2018). WST a en effet été utilisé de cette manière pour présenter les différents comptes de corpus ci-dessus, et sera également utilisé pour les illustrations macrostructurelles et microstructurelles dans les deux prochaines parties de cet ensemble de trois articles.

Cependant, et comme nous l'expliquerons dans la Partie 2, le corpus Lusoga de 1,7 million de mots a également été étiqueté en catégories grammaticales et lemmatisé à des fins lexicographiques. L'un ou même les deux de ces niveaux (c'est-à-dire les étiquettes de catégories grammaticales et/ou les lemmes de chaque mot orthographique) peuvent également être ajoutés en tant qu'étiquettes à tous (ou une partie des) 1,7 million de tokens du corpus Lusoga. Des logiciels tels que WST sont également capables de gérer de tels fichiers de texte marqués.

## 3.5.8 Identifiants de fichiers de corpus, bibliographie des noms de fichiers de corpus et base de données de métadonnées de corpus

Comme on a pu le voir dans les exemples (1) et (2), pour le matériel extrait du corpus, il est de bonne pratique de mentionner la source d'où il a été tiré. Dans (1) cette information a été présentée après tous les exemples, et dans (2) cela a été fait sur la ligne suivant la glose interligne et la traduction. Dans tous les cas, les détails du corpus sont présentés entre crochets.

En réalité, pour tout matériel cité d'un corpus, que ce soit à des fins lexicographiques ou plus généralement en linguistique de corpus, trois niveaux distincts d'informations supplémentaires peuvent être fournis pour chaque source. Au niveau du matériel cité lui-même, un identifiant de fichier peut être fourni, ainsi que des « informations minimales », indiquant ici si l'exemple traité est tiré de la section écrite ou orale du corpus, et des informations supplémentaires sur le genre et le sujet, ainsi que l'année ou la période, dans le format suivant :

## à des exemples

p16-01.png

Le nom de fichier sert également de point d'entrée à l'addendum 1, où des détails supplémentaires sur chaque source peuvent être trouvés. L'auteur (ou pour les enregistrements audio, l'interprète) ainsi que le titre de l'œuvre (soit tel que publié, soit tel que donné par nous), le nombre de types et de tokens pour l'œuvre, la source de l'œuvre, le lieu de publication et l'éditeur, ainsi que le nombre de pages de l'œuvre (ou pour les enregistrements audio, la durée de l'enregistrement) sont tous fournis dans cet addendum. Le format utilisé pour les douze emplacements d'information dans l'addendum 1 est toujours le suivant :

## dans l'Addendum 1

p16-02.png

Par exemple, le nom de fichier pour (1) ci-dessus révèle ce qui suit dans l'Addendum 1 :

p16-03.png

19,256 / 7,737 ● W ~ Retyping of image ● Kampala : Fondation Milton Obote ● 123 p.

Ce type d'information comprend ce que l'on trouverait dans une bibliographie traditionnelle (avant la première puce, après l'avant-dernière et la dernière puce), mais y ajoute des informations spécifiques au corpus (tout le reste entre les deux).

## dans la base de données de métadonnée de corpus

Addendum 1 est un extrait d'une base de données plus large, qui, pour les sources écrites et le cas échéant, comprend également le traducteur et la date de traduction, ainsi que le numéro d'édition et l'année de publication originale. Pour le matériel oral, cette base de données comprend en outre la date de l'enregistrement et les noms des enregistreurs et des transcripteurs. Enfin, pour chaque source, le rapport type-token standardisé (avec une base de 1 000) et l'écart-type de celui-ci sont également indiqués. 12

Un champ de notes est utilisé pour toute information supplémentaire qui doit être mentionnée. Cette base de données de métadonnées de corpus, qui regroupe toutes les métadonnées du corpus dans un format structuré, est disponible électroniquement et peut être consultée à BantUGent avec le corpus lui-même.

## 3.5.9 Base de données originale

Bien qu'il soit possible de stocker tous les 391 fichiers dans un seul dossier, il est bien plus intelligent de les organiser en divers dossiers et sous-dossiers, par exemple en reflétant les différents genres (12 sous-dossiers) ou les différents sujets (18 sous-dossiers). La façon dont cela est organisé pour un corpus particulier dépend de l'utilisation qui sera faite de ce corpus. Une autre division pourrait être orale ou écrite, ou l'utilisation de sous-dossiers qui reflètent les différentes périodes du corpus, ou même des combinaisons de tout ce qui précède en utilisant des sous-dossiers hiérarchisés. Ce qui s'est en outre révélé très utile est de garder plusieurs copies du corpus à disposition : dans chacune, on trouve les mêmes données, mais structurées différemment.

Ce qui est d'une importance primordiale, cependant, est de conserver une version parallèle de l'une de ces structures de corpus dans un endroit différent (hors site), où tous les fichiers originaux sont conservés. Là, l'audio original (.wav, .mp3, ...) et parfois même des vidéos (.mp4, .webm, ...) sont stockés, ainsi que les pages Web originales (.htm, .html, ...), des documents (.doc, .pdf, ...) et des images (.jpeg, .png, ...). Des fichiers temporaires tels que ceux utilisés pour transformer des documents numérisés («fichiers pdf d'image») avec un logiciel OCR (par exemple, .opd) en images lisibles par machine («fichiers pdf interrogeables») devraient également y être conservés. Cette version parallèle du corpus, ou base de données originale, fonctionne non seulement comme une sauvegarde à partir de laquelle les fichiers du corpus pourraient être régénérés chaque fois que cela s'avérerait nécessaire, mais c'est aussi le premier endroit où aller en cas de doute sur une certaine transcription (audio) ou l'orthographe dans une œuvre reconnue automatiquement (écrite). Les textes publiés, avec leur mise en forme, et les fichiers multimédias contiennent en outre plus d'informations que les versions texte (.txt) dans le corpus, ce qui peut parfois et pour certains usages être utile à consulter.

## 4. Discussion

Dans cet article, nous avons donné une description détaillée de la construction d'un corpus de langue générale pour le Lusoga, une langue bantoue sous-dotée. Nous avons montré qu'il est effectivement possible d'atteindre une taille substantielle, dans ce cas 1,7 million de tokens, dont un tiers consiste en des données orales, même si la construction de ce corpus a été essentiellement un effort d'une à deux personnes. Cela contraste fortement avec, par exemple, les corpus ALLEX/ALRI, pour lesquels des dizaines d'étudiants ont été envoyés sur le terrain et autant ont été enrôlés pour transcrire les enregistrements.

Notre corpus est un « corpus organique », car le matériel n'a pas seulement été ajouté au fil des ans, mais une partie a également été retirée, tandis que d'autres parties ont été remplacées après avoir été retravaillées. Le simple fait d’avoir plus de données ne signifie pas nécessairement que l’on dispose de meilleures données, car il faut également garder un œil sur l’équilibre. Dans l'aperçu présenté dans le présent article, le corpus Lusoga de 1,7 million de mots est un 'corpus brut', en ce sens qu'il n'a pas été annoté; mais il a été souligné qu'avec les résultats de la partie 2, les balises de parties du discours et/ou les balises de lemme pourraient enrichir ce corpus linguistiquement.

Nous avons également illustré l'importance de connaître son corpus, non seulement en termes de la distribution orale vs. écrite, mais de même en ce qui concerne la distribution des sources, des périodes, des genres et des sujets. Des variations sur notre présentation sont bien sûr possibles, et en effet dans les doctorats de Mberamihigo (2014), Nshemezimana (2016) et Misago (2018) pour Kirundi, ainsi que le doctorat de Kawalya (2017) pour Luganda, des graphiques en trois dimensions sont montrés en plus, la troisième dimension représentant les aspects diachroniques de leurs corpus. L'essentiel, toutefois, est qu'une description détaillée d'un corpus est nécessaire si l'on veut en faire un usage intelligent.

Comme l'indiquent les détails de l'addendum, nous accordons une importance particulière aux métadonnées d'un corpus. Les métadonnées peuvent manifestement être mises à profit lors de l'utilisation effective d'un corpus : à des fins lexicographiques, mais aussi bien au-delà dans la discipline plus large de la linguistique. Il existe sans aucun doute des différences entre les formes orale et écrite d'une langue, et certains phénomènes peuvent être réalisés légèrement différemment selon le genre ou le sujet, tout comme l'utilisation des mots diffère avec le registre. De même, pour les différences d'utilisation des mots selon l'auteur ou l'interprète, ou même la maison d'édition d'une certaine œuvre (chacune avec son propre guide de style et sa propre approche de la correction), et ainsi de suite. Des sous-corpus peuvent en effet être assemblés selon ces lignes.

Reformulé, selon l'usage que l'on entend faire d'un corpus, toutes les catégorisations données jusqu'à présent peuvent jouer un rôle important. Mais elles n'informent pas chaque étude de la même manière. Dans le domaine de la lexicographie, les deux premières et principales utilisations d'un corpus concernent la création de la macrostructure d'un dictionnaire d'une part, et la compilation des articles dans la microstructure d'autre part. Ces deux thèmes seront maintenant examinés, et illustrés pour Lusoga, dans deux études de suivi.

p19-01.png

## Remerciements

La recherche pour cet article a été financée par le Fonds spécial de recherche de l'Université de Gand. Merci aux deux arbitres anonymes.

## Notes de fin

1. Dans notre travail, Lusoga, comme dans toutes les mentions ultérieures du « corpus Lusoga », se réfère de manière restrictive uniquement à la variété Lutenga (Nabirye et al. 2016).

2. À la bibliothèque du Centre de recherche culturelle (CRC) à Jinja, on trouve également une quantité importante de littérature grise, rédigée par le personnel du CRC lui-même ou facilitée par celui-ci. Ces œuvres sont principalement destinées à un usage interne, de nature religieuse et n'ont généralement pas d'éditeur déclaré, mais peuvent être 'attribuées' au CRC (par exemple, CRC 1998b, Kasozi 2000, CRC 2003a, b, c, 2005b, 2008, Wabugoyera et al. 2008, CRC 2010, 2012a, b, c, d, e, f, g). D'autres œuvres religieuses n'ont souvent pas d'années de publication, comme Mwesigwa (s.d.), à l'exception de celles publiées par The Bible Society of Uganda, pour lesquelles, voir la note de fin 8. Récemment, le CRC a commencé à rééditer des œuvres antérieures, y compris CRC (2009) et Kaluuba et Korse (2010). Le CRC a également joué un rôle de pionnier dans la production des premières grammaires pour le Lusoga (Korse 1999, CRC 2004, Wambi et al. 2005, Kuunya 2011b), des premiers dictionnaires bilingues Lusoga–Anglais (Korse 2000, Gonza 2007), de nouvelles orthographes (LULANDA et CRC 2001, 2004), ainsi que des livres de lecture (par exemple, Gulere et Wambi 2011).

3. Gulere a également compilé un dictionnaire bilingue Lusoga–anglais (Gulere 2009).

4. À BantUGent, un corpus diachronique pour le swahili d'une profondeur pouvant aller jusqu'à deux siècles est en cours de construction. Des articles de recherche n'ont pas encore été publiés, cependant, bien que des résultats préliminaires aient été présentés lors de conférences (Devos et de Schryver 2013, 2016).

5. Bien que ce ne soit pas magique, Rundell et Stock (1992 : 46) font référence à cette partie d'un corpus comme le « Saint Graal » : « La parole spontanée, cependant — la conversation quotidienne des membres ordinaires du public — n'a jusqu'à présent été disponible qu'en très petites quantités et pour les lexicographes, cela reste le "Saint Graal". »

6. Dans les descriptions précédentes de la construction de corpus pour les langues bantoues, une certaine attention a été accordée au type d'erreurs de ROC auxquelles il faut faire face (de Schryver 1999: 116). Le logiciel OCR d'aujourd'hui est cependant si performant que tout ce qu'il faut retenir est que la combinaison de lettres lue comme 'rn' doit souvent être corrigée en une seule lettre 'm'.

7. Observez que du matériel des années 1980 a finalement été trouvé, dans une publication académique (Cohen 1986), suite à une recherche mémorable (Nabirye 2016 : 25-27). Bien que finalement publié en 1986, ce matériel édité est basé sur des enregistrements réalisés deux décennies plus tôt, en 1966-1967.

8. Un entrant tardif — au sens où il est arrivé trop tard pour être ajouté au corpus de 1,7 million de mots en Lusoga (en dehors du fait qu'il n'aurait peut-être pas été souhaitable pour des raisons de représentativité et d'équilibre) — est la Bible complète en Lusoga, qui est devenue disponible en 2014 (BSU 2014). Comme c’est normalement le cas avec les œuvres bibliques, la Bible complète (BSU 2014) incorpore le Nouveau Testament (BSU 1998) – publié plus tôt et inclus dans le corpus Lusoga de 1,7 million de mots. Le Nouveau Testament lui-même a incorporé l'Évangile de Marc encore plus ancien (BSU 1996), qui à son tour a incorporé les chapitres 4 et 5 encore plus anciens du même évangile (BSU 1994). Après la sortie du Nouveau Testament, au moins une autre édition est apparue, avec l'ajout des Psaumes de l'Ancien Testament (BSU 2011).

9. Le sujet Langue comprend principalement du matériel sur l'enseignement de la langue de Lusoga et du matériel pédagogique pour Lusoga (écrit en Lusoga), ainsi que des textes de sites Web et des résumés de revues sur Lusoga (écrit en Lusoga).

10. Voir Nabirye et al. (2016) pour plus d’informations sur ces questions phonétiques.

11. Ou, comme l'écrit Kennedy (1998 : 82) : « Une transcription est une approximation écrite imparfaite d'un événement de parole qui existe initialement comme une danse de molécules d'air. Le niveau de délicatesse ou la quantité de détails dans une transcription est [...] lié à l'usage qui sera fait de la transcription ».

12. Comme le définit Scott (1996-2018), 'le ratio type/token standardisé (STTR) est calculé tous les n mots au fur et à mesure que Wordlist parcourt chaque fichier texte. Par défaut, n = 1 000. En d'autres termes, le ratio est calculé pour les 1 000 premiers mots, puis recalculé pour les 1 000 suivants, et ainsi de suite jusqu'à la fin de votre texte ou de votre corpus. Une moyenne courante est calculée, ce qui signifie que vous obtenez un rapport type / jeton moyen basé sur des morceaux de texte consécutifs de 1 000 mots. (Les textes de moins de 1 000 mots (ou quelle que soit la valeur de n) recevront un rapport type/token standardisé de 0.) ».

## Notes

## Références

Adelaar, W.F.H. 2014. Endangered Languages with Millions of Speakers: Focus on Quechua in Peru. JournaLIPP 3: 1-12.

Atkins, B.T.S., J. Clear and N. Ostler. 1992. Corpus Design Criteria. Literary and Linguistic Computing 7(1): 1-16.

BNC. 1994–2018. British National Corpus. Available online at: http://www.natcorp.ox.ac.uk/.

Bostoen, K. and G.-M. de Schryver. 2015. Linguistic Innovation, Political Centralization and Economic Integration in the Kongo Kingdom: Reconstructing the Spread of Prefix Reduction. Diachronica 32(2): 139-185 + 13 pages of supplementary material online.

BSU. 1994. Mariko Omutwe Ogwokuna n'Ogwokutaanu mu Lusoga [A Selection from St. Mark's Gospel Chapters 4 and 5 in Lusoga]. Kampala: The Bible Society of Uganda.

BSU. 1996. Mariko. Amawulire Amalungi mu Lusoga [The Gospel of Mark in Lusoga]. Kampala: The Bible Society of Uganda.

BSU. 1998. Endagaano Empyaka [New Testament]. Kampala: The Bible Society of Uganda.

BSU. 2011. Endagaano Empyaka ni Zabbuli [New Testament and Psalms]. Kampala: The Bible Society of Uganda.

BSU. 2014. Baibuli. Ekibono kya Katonda. Omuli n'ebitabo ebyetebwa deuterokanoniko/apokurifa [Bible. The Word of God, Which Also has the Books Known as Deuteronomy/Apocrypha]. Kampala: The Bible Society of Uganda.

Byandala, G.I. 1963. The Lusoga Orthography. Iganga.

Chabata, E. 2000. The Shona Corpus and the Problem of Tagging. Lexikos 10: 75-85.

Cohen, D.W. 1986. Towards a Reconstructed Past: Historical Texts from Busoga, Uganda (Union Académique Internationale, Fontes Historiae Africanae Series Varia III). Oxford: Oxford University Press (for the British Academy).

Condon, M.A. 1911. Contribution to the Ethnography of the Basoga-Batamba Uganda Protectorate, Br. E. Africa. Part 2. Anthropos: International Review of Ethnology and Linguistics 6(2): 366-384.

CRC. 1998a. Kintu. Jinja: Cultural Research Center.

CRC. 1998b. Priestly Ordination of Rev. Richard Kayaga Gonza, Rev. Silvester Makwali. Bugembe: Diocese of Jinja.

CRC. 1999a. Ababita Ababiri. Jinja: Cultural Research Centre.

CRC. 1999b. Akatabo Akasooka ak'Enfumo edh'Abasoga. Jinja: Cultural Research Center.

CRC. 1999c. Amagezi Tigamalwayo. Jinja: Cultural Research Center.

CRC. 1999d. Ensambo edh'Abasoga. Jinja: Cultural Research Center.

CRC. 1999e. Mwidhe Tufume. Jinja: Cultural Research Center.

CRC. 1999f. Obufunvu Magezi. Jinja: Cultural Research Centre.

CRC. 1999g. Omuvangano mu Busoga. Jinja: Cultural Research Centre.

CRC. 1999h. Twire ku Butaka. Jinja: Cultural Research Centre.

CRC. 2000a. Enkabi Ekifiini mu Busoga. Jinja: Cultural Research Centre.

CRC. 2000b. Lwaki Abakazi Tibabeeda Mulambo. Jinja: Cultural Research Centre.

CRC. 2002. Ebikoiko eby'Abasoga. Jinja: Cultural Research Centre.

CRC. 2003a. Diocesan Family Day. Iganga: Diocesan Printery.

CRC. 2003b. The Priestly Ordination for Rev. Deacon Mbaziira Henry Jude, Rev. Deacon Musana Paul. Bugembe: Diocesan Printery.

CRC. 2003c. Priestly Ordination of Rev. Serapio Kasuura Wamara Araali. Bugembe: Diocese of Jinja.

CRC. 2004. A Lusoga Grammar (Revision of Korse 1999). Jinja: Cultural Research Centre.

CRC. 2005a. Ebindi kw'Idembe ery'Obw'omuntu mu Nsi Yoonayoona. Kisubi: Marianum Publishing Company.

CRC. 2005b. Priestly Ordination of Deacon Mwangi Simon Gitua, Deacon Mugabe Paschal Atwooki, Deacon Jenga Fred. Jinja: Little Sisters of St. Francis.

CRC. 2008. Enhembo mu Mikolo Emitukuvu Egyo Busaserdooti, Obudyakoni ne Miruka e Kyebando Parish nga 02-08-2008. Kyebando.

CRC. 2009. Ensambo dh'Abasoga (Kisoga Proverbs) (Revision of CRC 1999). Kisubi: Marianum Publishing Company.

CRC. 2010. Installation of Rt. Rev. Bishop Charles Martin Wamika as Bishop of Diocese of Jinja. Kisubi: Marianum Publishing Company.

CRC. 2011. Ensengeka y'Omusomo gw'Ekikulu (Curriculum for Functional Adult Learners in Lusoga). Kisubi: Marianum Publishing Company.

CRC. 2012a. Basoga Catholics in and Around Kampala. Nsambya: Diocese of Jinja.

CRC. 2012b. Missa mu Lusoga Ebiseera eby'Amatuuka n'Amazaalibwa. Jinja: Diocese of Jinja.

CRC. 2012c. Missa mu Lusoga Ebiseera eby'Amazuukira. Jinja: Diocese of Jinja.

CRC. 2012d. Missa mu Lusoga Ebiseera eby'Ekisiibo. Jinja: Diocese of Jinja.

CRC. 2012e. Missa mu Lusoga Ebiseera eby'Omwaka n'Enaku edh'Abatuukirivuu. Jinja: Diocese of Jinja.

CRC. 2012f. Missa mu Lusoga Ensengeka y'Emikolo gya Wiiki Entukuvu. Jinja: Diocese of Jinja.

CRC. 2012g. Thanks Giving Mass. for Rev. Sr. Restetuta Wangoye. Jinja: Diocese of Jinja.

de Schryver, G.-M. 1999. Bantu Lexicography and the Concept of Simultaneous Feedback, Some Preliminary Observations on the Introduction of a New Methodology for the Compilation of Dictionaries with Special Reference to a Bilingual Learner's Dictionary Cilubà-Dutch. Unpublished M.A. dissertation. Ghent: Ghent University.

de Schryver, G.-M. 2002. Web for/as Corpus: A Perspective for the African Languages. Nordic Journal of African Studies 11(2): 266-282.

de Schryver, G.-M. and R. Gauton. 2002. The Zulu Locative Prefix ku- Revisited: A Corpus-based Approach. Southern African Linguistics and Applied Language Studies 20(4): 201-220.

de Schryver, G.-M. and M. Nabirye. 2010. A Quantitative Analysis of the Morphology, Morphophonology and Semantic Import of the Lusoga Noun. Africana Linguistica 16: 97-153.

de Schryver, G.-M. and D.J. Prinsloo. 2000. The Compilation of Electronic Corpora, With Special Reference to the African Languages. Southern African Linguistics and Applied Language Studies 18(1-4): 89-106.

Devos, M. and G.-M. de Schryver. 2013. From 'habitually going' to 'maybe': Grammaticalization and Lexicalization of an Epistemic Sentence Adverb in Swahili. Anon. (Ed.). 2013. Abstracts of The 21st International Conference on Historical Linguistics: 29. Oslo: University of Oslo.

Devos, M. and G.-M. de Schryver. 2016. From Usually Going to Epistemic Possibility. Origin and Development of an Epistemic Sentence Adverb in Swahili. Anon. (Ed.). 2016. 6th International Conference on Bantu Languages, Workshop on the Expression of Mood and Modality in Bantu Languages: 11. Helsinki: University of Helsinki.

Facebook. 2004–18. Facebook Online Social Media and Social Networking Service. Available online at: https://www.facebook.com.

Gonza, R.K. 2007. Lusoga–English Dictionary and English–Lusoga Dictionary (revision of Korse 2000). Kampala: MK Publishers.

Gulere, C.W. 2007a. Nantamegwa (translation into Lusoga of Antigone, a play by Sophocles from 441 BC). Busembatya: Lusoga Language Academic Board.

Gulere, C.W. 2007b. Omugole (translation into Lusoga of The Bride, a play by Bukenya from 1987). Busembatya: Lusoga Language Academic Board.

Gulere, C.W. 2009. Lusoga–English Dictionary / Eibwanio. Kampala: Fountain Publishers.

Gulere, C.W. 2011a. Abasikawutu. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. 2011b. Amagelo mu Nsiko. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. 2011c. Ebikete bya Busoga. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. 2011d. Ekidhuubo kya Giligoori. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. 2011e. Engabo ya Busoga. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. 2011f. Lusoga Nguli Namanha. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. 2011g. Ndi ni Mukazi Wange. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. 2011h. Nsobola Nsobola. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. 2011i. Ogusolo ni Ekikaadho. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. 2011j. Okusanhusa Tikwesanhusa. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Gulere, C.W. and M. Wambi. 2011. Lusoga Olusonhe. Busembatia: Association of Lusoga Language Educationists, Researchers and Translators.

Guthrie, M. 1948. The Classification of the Bantu Languages (Handbook of African Languages). London: Oxford University Press (for the International African Institute).

Hadebe, S. 2002. The Ndebele Language Corpus: A Review of Some Factors Influencing the Content of the Corpus. Lexikos 12: 159-170.

Hanks, P. 2012. The Corpus Revolution in Lexicography. International Journal of Lexicography 25(4): 398-436.

Hurskainen, A. 2016. Helsinki Corpus of Swahili 2.0 (HCS 2.0) Annotated Version. Available online at: http://urn.fi/urn:nbn:fi:lb-2016011301.

Johnston, H.H. 1902. The Uganda Protectorate. An Attempt to Give Some Description of the Physical Geography, Botany, Zoology, Anthropology, Languages and History of the Territories under British Protection in East Central Africa, between the Congo Free State and the Rift Valley and between the First Degree of South Latitude and the Fifth Degree of North Latitude. London: Hutchinson & Co.

Kajolya, J.B.N. 1990. The Lusoga Orthography (revision of Byandala 1963). Jinja: Lusoga Ecumenical Committee.

Kaluuba, J.P., J. Kivuunike, J.S. Dhizaala and C. Nabirye. 2010. Gw'Olekera Abato: Okusoma kuleeta obusobozi. Jinja: Cultural Research Centre, Marianum Publishing Company and Literacy and Adult Basic Education.

Kaluuba, J.P. and P. Korse. 2010. Kintu (revision of CRC 1998). Jinja: Cultural Research Centre.

Kasozi, J. 2000. Mwidhe Tugye Tusenge. Jinja: Diocese of Jinja.

Kawalya, D. 2017. A Corpus-driven Study of the Expression of Modality in Luganda (Bantu, JE15). Unpublished Ph.D. dissertation. Ghent: Ghent University.

Kawalya, D., G.-M. de Schryver and K. Bostoen. 2018. From Conditionality to Modality in Luganda (Bantu, JE15): A Synchronic and Diachronic Corpus Analysis of the Verbal Prefix -andi-. Journal of Pragmatics 127: 84-106.

Kennedy, G. 1998. An Introduction to Corpus Linguistics (Studies in Language and Linguistics). Harlow, Essex: Addison Wesley Longman.

Kodh'eyo. 1997–98. Kodh'eyo: Busoga etebenkere (a short-lived newspaper in Lusoga). Kampala: Kodh'eyo Publications.

Korse, P. 1999. A Lusoga Grammar. Jinja: Cultural Research Centre.

Korse, P. 2000. Dictionary Lusoga–English / English–Lusoga. Jinja: Cultural Research Centre.

Kuunya, C. 2011a. Agakuba Omughafu. Kisubi: Marianum Publishing Company.

Kuunya, C. 2011b. Gulaama ey'Olusoga [Grammar of Lusoga]. Kisubi: Marianum Publishing Company.

LULANDA and CRC. 2001. Empandiika ey'Olulimi Olusoga Enkalamu [Standard Lusoga Orthography]. Jinja: Lusoga Language Development Academy & Cultural Research Centre.

LULANDA and CRC. 2004. Empandiika ey'Olulimi Olusoga Enkalamu [Standard Lusoga Orthography] (2nd edition). Jinja: Lusoga Language Development Academy & Cultural Research Centre.

Lyavala-Lwanga, E.J. 1967. Endheso dh'Abasoga [Proverbs of the Basoga]. Kampala: Milton Obote Foundation.

Lyavala-Lwanga, E.J. 1969. Kiyini Kibi [on language and Lusoga riddles]. Kampala: Milton Obote Foundation.

Maho, J.F. 2009. NUGL Online: The Online version of the New Updated Guthrie List, a Referential Classification of the Bantu Languages. Available online at: http://goto.glocalnet.net/mahopapers/nuglonline.pdf.

Mberamihigo, F. 2014. L'expression de la modalité en kirundi : Exploitation d'un corpus électronique. Unpublished Ph.D. dissertation. Brussels; Ghent: Université libre de Bruxelles; Ghent University.

Mberamihigo, F., G.-M. de Schryver and K. Bostoen. 2016. Entre verbe et adverbe : Grammaticalisation et dégrammaticalisation du marqueur épistémique umeengo/umeenga en kirundi (bantou, JD62). Journal of African Languages and Linguistics 37(2): 247-286.

Misago, M.-J. 2018. Les verbes de mouvement et l'expression du lieu en kirundi (bantou, JD62) : Une étude linguistique basée sur un corpus. Unpublished Ph.D. dissertation. Ghent: Ghent University.

Mwesigwa, R. s.d. Mu Bigere Bye. Olugero lw'Abasoga ku kugoberera Yesu. Jinja: Church of Christ.

Nabirye, M. 2008. Compilation of the Monolingual Lusoga Dictionary. Unpublished M.A. dissertation. Kampala: Makerere University.

Nabirye, M. 2009. Eiwanika ly'Olusoga. Eiwanika ly'aboogezi b'Olusoga n'abo abenda okwega Olusoga [A Dictionary of Lusoga. For Speakers of Lusoga, and for Those Who Would Like to Learn Lusoga]. Kampala: Menha Publishers.

Nabirye, M. 2016. A Corpus-based Grammar of Lusoga. Unpublished Ph.D. dissertation. Ghent: Ghent University.

Nabirye, M. and G.-M. de Schryver. 2011. From Corpus to Dictionary: A Hybrid Prescriptive, Descriptive and Proscriptive Undertaking. Lexikos 21: 120-143.

Nabirye, M., G.-M. de Schryver and J. Verhoeven. 2016. Illustrations of the IPA: Lusoga (Lutenga). Journal of the International Phonetic Association 46(2): 219-228 (+ supplementary audio online).

NCDC. 2006. THEMA News Letter (Issue 2. December 2006). Kampala: National Curriculum Development Centre.

Ndimugezi. 1998–99. Ndimugezi n'omukobere: The Factfinder (a short-lived newspaper, with sections in Lusoga). Jinja: Ndimugezi Publications.

Nshemezimana, E. 2016. Morphosyntaxe et structure informationnelle en kirundi : Focus et stratégies de focalisation. Unpublished Ph.D. dissertation. Ghent: Ghent University.

OmniPage. 1995–2018. Optical character recognition (OCR) software now available from Nuance Communications. Available online at: http://www.nuance.com/for-individuals/by-product/omnipage/.

Prinsloo, D.J. 2015. Corpus-based Lexicography for Lesser-resourced Languages — Maximizing the Limited Corpus. Lexikos 25: 285-300.

Prinsloo, D.J. and G.-M. de Schryver. 2001. Monitoring the Stability of a Growing Organic Corpus, with Special Reference to Sepedi and Xitsonga. Dictionaries: Journal of The Dictionary Society of North America 22: 85-129.

Prinsloo, D.J. and G.-M. de Schryver. 2005. Managing Eleven Parallel Corpora and the Extraction of Data in All Official South African Languages.

Daelemans, W., T. du Plessis, C. Snyman and L. Teck (Eds). 2005. Multilingualism and Electronic Language Management. Proceedings of the 4th International MIDP Colloquium, 22–23 September 2003, Bloemfontein, South Africa (Studies in Language Policy in South Africa 4): 100-122. Pretoria: Van Schaik Publishers.

Rundell, M. and P. Stock. 1992. The Corpus Revolution 3. A Consideration of the Prospects and Potential of Corpus-and-concordance Lexicography (third article of three). English Today, The International Review of the English Language 8(4): 45-51.

Scott, M. 1996–2018. WordSmith Tools. Available online at: http://www.lexically.net/wordsmith/.

Sene-Mongaba, B. 2013. Le lingála dans l'enseignement des sciences dans les écoles de Kinshasa : Une approche socioterminologique. Unpublished Ph.D. dissertation. Ghent: Ghent University.

Sene-Mongaba, B. 2015. The Making of Lingala Corpus: An Under-resourced Language and the Internet. Procedia — Social and Behavioral Sciences 198: 442-450.

UBOS. 2006. The 2002 Uganda Population and Housing Census, Analytical Report, Population Composition. Kampala: Uganda Bureau of Statistics.

UBOS. 2016. The National Population and Housing Census 2014 — Main Report. Kampala: Uganda Bureau of Statistics.

Wabugoyera, J.B. Kasubi, J.P. Kaluuba, Mukama, M. Maganda and M. Maganda. 2008. Ekimuliikirira, August-October 2008. Jinja: Diocese of Jinja.

Wambi, M., R. Naigaga and CRC. 2005. Idha Tusome [Come and We Read]. Jinja: Lusoga Language Authority.

YouTube. 2005–18. YouTube video-sharing website. Available online at: https://www.youtube. com.

Addendum 1 : Bibliographie des noms de fichiers de corpus pour les 391 sources du corpus Lusoga de 1,7 million d'éléments

p26-01.png

p27-01.png

p28-01.png

p29-01.png

p30-01.png

p31-01.png

p32-01.png

p33-01.png

p34-01.png

p35-01.png

p36-01.png

p37-01.png

p38-01.png

p39-01.png

p40-01.png

p41-01.png

p42-01.png

p43-01.png

p44-01.png

p45-01.png

p46-01.png

p47-01.png
