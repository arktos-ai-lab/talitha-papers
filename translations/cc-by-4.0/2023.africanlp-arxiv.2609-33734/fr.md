> Machine translation (fr) of "Yorùbá in Unicode: An Overview of a Problem" by Kólá Túbòsún, https://arxiv.org/abs/2609.33734, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Yorùbá en Unicode : Un aperçu d'un problème

Kólá Túbòsún

**Affiliations**  
By Kọ́lá Túbọ̀sún  
Yoruba Names Project ( | www.YorubaName.com)

## Résumé

Il y a un problème récurrent dans l'écriture du Yorùbá sur Internet et sur ordinateur qui s'est avéré intraitable au fil des ans. La langue (ainsi que d'autres langues africaines qui dépendent des diacritiques pour la désambiguïsation) nécessite un petit ensemble de caractères précomposés que Unicode n'encode pas. Cela a forcé les rédacteurs et les systèmes numériques à s'appuyer sur la combinaison de séquences de caractères qui se comportent de manière incohérente entre les plates-formes, sont corrompues lors de la substitution de polices et échouent lors de la recherche. Cet article documente cet échec dans une gamme de contextes du monde réel, des livres publiés aux plateformes web en passant par les claviers mobiles, en utilisant des preuves personnelles et empiriques. Il identifie la politique de stabilité de normalisation NFC d'Unicode comme la contrainte structurelle qui empêche une solution simple, plaidant pour une intervention directe du Consortium dans la résolution du problème actif, proposant une demande formelle d'encodage pour les quatre principaux caractères yorùbá comme le chemin le plus durable vers la résolution.

## Ambiguïtés tonales du yorùbá

Le yorùbá, une langue nigero-congolaise parlée par plus de 40 millions de locuteurs dans le monde, est une langue tonale (Bámgbóṣé, 1966; Akinlabí, 2004), ce qui signifie que la hauteur du ton dans la langue est importante dans le changement de sens. Cela diffère des langues intonatives dans lesquelles la variation de la hauteur tonale (intonation) est significative pour la fonction grammaticale ou l'attitude. Ainsi, en anglais, par exemple, "You have come" et "You have come?" sonnent différemment à cause de l'intonation placée sur le dernier mot. Il change le sens de la phrase d'une déclaration à une question, mais ne modifie en rien le sens du mot « come » sur lequel l'intonation est fixée. Environ soixante à soixante-dix pour cent des langues du monde sont tonales (Yip, 2002; Pulleyblank, 2004).

En yorùbá, la différence entre ọwọ́, ọwọ̀ et ọ̀wọ̀ est lexicalement significative. Ils signifient 'main', 'balai', et 'respect' respectivement. (Lorsqu'il est écrit avec un Ọ̀ majuscule, le dernier, Ọ̀wọ̀, désigne une ville de l'État d'Ondo au Nigeria).

La présence de ce type d'ambiguïté lexicale rendait important que l'orthographe de la langue soit capable de fournir une désambiguïsation appropriée lorsque les mots sont écrits. Sinon, une phrase comme "Fun mi l'owo" sans aucun marquage peut signifier n'importe quoi de "Donnez-moi une main" à "Donnez-moi du respect". Des phrases plus longues posent des difficultés de compréhension encore plus grandes, comme je l'ai montré en dégageant au moins cinquante-cinq possibilités de signification en anglais à partir d'une simple phrase en yorùbá présentée sans signes diacritiques : « Baba mi ni oko nla. »

Voici les dix premiers:

1. Père s'est déplacé à l'intérieur de la grande ferme (bàbá mì ní oko ńlá)

2. Père a bougé/secoué à l'intérieur de la grosse voiture (bàbá mì ní ọkọ̀ ńlá)

3. Le sorgho a tremblé dans la grande ferme (bàbà mì ní oko ńlá)

4. Le sorgho a tremblé à l'intérieur de la grande voiture (bàbà mì ní ọkọ̀ ńlá)

5. Mon bronze est une grosse voiture (bàbà mi ni ọkọ̀ ńlá)

6. Mon bronze a une grosse voiture (bàbà mi ní ọkọ̀ ńlá)

7. Mon bronze est une grande ferme (bàbà mi ni oko ńlá)

8. Mon bronze a une grande ferme (bàbà mi ní oko ńlá)

9. Mon bronze est un gros pénis (bàbà mi ni okó ńlá)

10. Mon bronze a un gros pénis (bàbà mi ní okó ńlá)

(Túbọ̀sún, 2018a)

La difficulté que ces ambiguïtés posent pour les apprenants non natifs a été documentée expérimentalement : Ọlátúbọ̀sún (2012) a constaté que les locuteurs adultes de l'anglais américain éprouvaient systématiquement des difficultés avec le contraste tonal en production, même lorsque leur tessiture se situait dans les normes des locuteurs natifs, ce qui suggère que le problème relève de la discrimination relative de la hauteur plutôt que de la capacité absolue de hauteur.

## Une brève histoire de l'orthographe Yorùbá

Le yorùbá n'a pas toujours été une langue écrite, et il n'existe encore aucune preuve qu'il ait possédé un système d'écriture indigène (Brandon, 2008). Ce n'est qu'à l'époque coloniale que l'écriture s'est développée dans le pays yoruba (Oyěníyì, 2016). Mais peu avant le contact avec les Européens en Afrique de l'Ouest, le yorùbá avait été écrit avec un système appelé Ajami, basé sur l'alphabet arabe. Ils avaient commercé avec les Arabes à travers les routes commerciales du désert. Mais l'arrivée du contact britannique, de la traite des esclaves, de l'activité missionnaire, et finalement du colonialisme, a érodé le développement de l'Ajami, et l'a remplacé par l'alphabet romain.

La présence de tons en Yorùbá a cependant rendu l'adoption de l'alphabet romain une entreprise plus exigeante, tout comme ce fut le cas avec l'Ajami, comme le documente Ògúnbíyǐ (2003). Les premiers écrivains de la langue ont rapidement découvert que, contrairement à ce qui se passe en anglais, il faudrait des modifications supplémentaires de caractères sur l'alphabet romain pour écrire correctement en Yorùbá intelligible. Ce n'était pas une décision facile à prendre. Àjàyí (1960) décrit ces premiers jours d'activité missionnaire au Nigeria où le Révérend Samuel Àjàyí Crowther, alors un ministre nouvellement ordonné de la Church Missionary Society (C.M.S), et le Rév. C.A. Gollmer, un missionnaire à Badagry originaire d'Allemagne, ont évoqué pour la première fois l'idée d'écrire avec des diacritiques. Gollmer, qui avait de l'expérience avec d'autres langues européennes comme l'italien, le français, le latin, le grec et l'hébreu, pensait qu'il valait mieux modéliser l'écriture sur l'italien (où "un son doit être représenté par une seule lettre") plutôt que sur le modèle anglais avec ses orthographes irrégulières, où les 'ou' dans les mots 'through', 'thought' et 'though', par exemple, sont prononcés différemment.

Mais les réactions à cette suggestion ont apparemment varié de tièdes à négatives à hostiles, avec un certain Prof. Lee cité comme ayant écrit que, mis à part les accents, "je n'utiliserais aucune autre marque diacritique… et préférerais utiliser des lettres doubles ou combinées… peut-être que des marques telles que la cédille française ç ou le polonais ą peuvent être exceptées" (Àjàyí, 1960, p. 51). L'auteur a cependant admis la probabilité que les objections aient pu également provenir des problèmes anticipés de l'imprimerie de la C.M.S, justifiant la préférence de l'aw sur le ọ. Finalement, même lorsque certaines de ces modestes marques diacritiques ont été acceptées, elles n'étaient toujours pas universellement acceptées, de sorte que lorsque le Livre de Prières a été publié en 1850, il était complètement dépourvu de diacritiques. Le révérend W. Knight, le secrétaire de la C.M.S., a justifié cela dans une lettre de décembre 1852 à Crowther, laissant entendre qu'ils pourraient devenir des obstacles à « l'acquisition par un indigène de l'art de lire » puisque « leur apprendre à lire est notre grand but » (ibid., p. 53).

Pendant ce temps, des livres étaient publiés qui utilisaient les diacritiques à différents niveaux de (in)cohérence. Le révérend Crowther avait publié son The Vocabulary of Yorùbá en 1843. C'était, à l'exception des courtes listes de mots de ses mentors missionnaires européens antérieurs, la première grande œuvre de lexicographie Yorùbá, utilisant un système qui n'utilisait ni pleinement les diacritiques ni ne les évitait totalement. L'influence des partisans de l'orthographe de style anglais était évidente dans les orthographes irrégulières qui laisseraient le lecteur d'aujourd'hui très confus. Par exemple, un mot pour «truly», qui sera écrit aujourd'hui comme «l'óòótọ́» a été écrit par Crowther comme «Lotoh» (page 31). Et pour utiliser l'exemple de 'owo' précédemment référencé, ces orthographes ont été trouvées:

p03-01.png

p04-01.png

En Yorùbá moderne, le dernier mot de la liste, pour « bouillir », serait écrit comme « oówo ». Ce qui était évident dans les premiers travaux de Crowther, même à partir de ce petit exemple, était l'absence d'un système reconnaissable. Rien dans le texte n'aurait pu dire à un lecteur pourquoi le mot pour 'main' et le mot pour 'balai' différaient seulement d'une lettre h/r même si leur différence était une question de ton : Ọwọ́ (main) : Ọwọ̀ (balai). D'autres exemples avec d'autres mots dans la langue l'ont montré plus clairement.

p04-patch01.png

La comparaison la plus proche ici serait le mot pour « vous » et celui pour « dos ». En yorùbá moderne, il s'agirait respectivement de « ẹ̀yin » et « ẹ̀yìn » — également une question de ton, le premier avec un ton moyen sur la deuxième syllabe tandis que le second avec un ton bas dans la même position. Rien dans l'option de Crowther n'était cohérent avec la décision qu'il avait prise plus tôt avec « balai » et « main ». Ainsi, The Vocabulary, bien que très utile comme première tentative de s’attaquer à la complexité du discours yorùbá à l’écrit, a peu aidé les lecteurs à parvenir à une compréhension intuitive du comportement tonal du yorùbá.

Mais au milieu du 19e siècle, plus d'Africains avaient commencé à écrire et à publier dans cette langue, chacun d'eux influencé par leurs propres mentors allemands ou français, leur opinion personnelle sur la manière dont la langue devait être écrite, et les erreurs qu'ils avaient remarquées dans le travail du révérend Crowther. Cela a finalement conduit à la Conférence de 1875 où certaines règles de base ont été établies, et avec laquelle Yorùbá a été écrit dans le 20ème siècle. Il comprend l'adoption de « gb » (et non bh ou b) pour l'occlusive labio-vélaire, « p » au lieu de « kp », les sous-points ọ, ẹ, ṣ, le tilde ~ sur les voyelles nasalisées et sur les tons de contour, et la curieuse règle d'utiliser le diacritique tonal seulement sur la première syllabe du « mot polysyllabique portant le même ton tout au long » (page 55), entre autres.

p05-01.png

Figure 1 : Ìwé Àdúrà Yorùbá. (Livre de prières de l'Église yorùbá) Church Missionary Society (1878), montrant une orthographe yorùbá plus ancienne et différents aménagements des diacritiques de tons et de voyelles antérieures.

Au fil des ans, avec une utilisation plus large du Yorùbá à l'écrit, un système plus organique et naturellement moins uniforme s'est développé au sein de la communauté linguistique. Les pamphlets, les écritures, les recueils de chansons, les manuels et autres écrits en Yorùbá portaient chacun des systèmes d'écriture souvent similaires mais généralement différents, mais des tendances ont émergé. En 1965, l'autre révision majeure de l'orthographe a eu lieu, grâce au travail d'Ayọ̀ Bámgbóṣé, qui a proposé un certain nombre de changements substantiels à la façon dont la langue est écrite, dont certains ont été adoptés et sont présents dans la façon dont la langue est écrite aujourd'hui. Quatre éléments pertinents des règles résumées sont à noter ici:

5. Le tilde doit être remplacé par des voyelles doubles, par exemple õrun « soleil » doit être orthographié oòrùn.

6. La nasale syllabique doit être orthographiée n dans tous les cas, par exemple ó ḿbọ̀ « il vient » doit être orthographié ó ńbọ̀ ; ng ò mọ̀ « je ne sais pas » doit être orthographié n̄ ò mọ̀.

8. Les lettres doubles pour indiquer une consonne et l'orthographe sh doivent être abandonnées, par exemple Ìddó doit être orthographié "Ìdó", Òshogbo doit être orthographié "Òṣogbo".

9. Les tons doivent être indiqués dans tous les cas. Le ton moyen doit être indiqué avec un macron uniquement sur une nasale syllabique ; et le ton bas assimilé doit être indiqué avec un point, par exemple panla « morue séchée » doit être orthographié pānla ; lóní « aujourd'hui » doit être orthographié lo.ní (Ibid., p.3)

(Les points 1 à 4 et 7 sont omis ici ; la liste complète se trouve dans Bámgbóṣé, 1965, p. 3.)

La présence de ces instructions sur le placement des marques de ton — et la reconnaissance par Bámgbóṣé lui-même dans l'introduction de l'article — montre que l'utilisation du diacritique pour marquer le ton était devenue courante avant 1964, année où l'article a été présenté pour la première fois sous forme de communication à l'Ẹgbẹ́ Ìjìlẹ̀ Yorùbá. Nous avions parcouru un long chemin depuis les groupes de consonnes de Crowther comme ci-dessous :

p06-patch01.png

Et ainsi, au moins depuis 1965, nous avons eu besoin d'écrire les voyelles et les consonnes, à la fois avec le point souscrit (par ex. ẹ, ọ, ṣ) et avec les diacritiques de notation des tons (par ex. é, è, ò, ó, ì, í, à, á, ù, ú), celles qui les combinent tous les deux (par ex. ẹ̀, ẹ́, ọ̀, ọ́), et celles avec des caractères spéciaux comme le caron (par ex. ǎ, ǒ, ě, ǐ), le macron (m̄, n̄) et l'accent circonflexe (ô, â, ê, î, û).

Certaines des recommandations de Bámgbóṣé n'ont finalement pas été retenues: comme la suggestion #9 d'avoir le ton bas assimilé "indiqué par un point". D'autres, comme la suggestion #5 de remplacer la tilde par des voyelles géminées, ont assuré la disparition totale de la tilde dans l'écriture du Yorùbá. La plupart des autres, surtout les suggestions concernant la présentation des mots, l'espacement et l'application des tons, ont été adoptées et certaines ont été améliorées par la suite. En 1983, il a dirigé une deuxième révision de l'orthographe (Bámgbóṣé, 1983), proposant de nouvelles façons d'écrire (ayé, ẹyẹ et àyà, au lieu de « aiyé », « ẹiyẹ » et « àìyà »), que certaines orthographes antérieures utilisées dans la bible (ọkọ̀nrin) soient remplacées par des orthographes plus modernes « ọkùnrin », et notamment que « le signe diacritique indiquant les voyelles ouvertes devrait être une barre verticale (queue) ou un point, mais jamais un tiret ». Celles-ci, ainsi que d'autres recommandations d'Awobuluyi (1978), ont largement défini la manière dont le yorùbá s'écrit aujourd'hui.

## Le paradoxe technologique

Depuis l'avènement de la technologie informatique, un nouveau problème est apparu, qui découle de la façon dont les lettres marquées Yorùbá apparaissent comme différentes de celles standard basées sur le latin. Comme le montre ce qui précède, des modifications des scripts latins standard étaient nécessaires pour fournir une désambiguïsation et d'autres besoins de normalisation orthographique. Mais les systèmes informatiques, lorsqu'ils ont été introduits pour la première fois sur le marché africain, n'ont pas nécessairement pris ces besoins en considération. Je me souviens avoir utilisé mon premier ordinateur en 2001 et avoir réalisé que je ne pouvais pas taper mon nom complet Kọ́láwọlé Ọlátúbọ̀sún sans devoir faire des sacrifices quant à savoir si je préférais les diacritiques sur les voyelles ou sous celles-ci, même si les deux sont nécessaires.

À l'époque, avec Microsoft Word, pour écrire en Yorùbá, il fallait se rendre dans la fonctionnalité Insertion > Symbole, qui affichait une boîte de différents symboles du monde entier, basée sur la norme Unicode, chaque caractère étant doté d'un code unique pour les distinguer les uns des autres. Et donc, pour écrire mon nom, j'aurais besoin d'écrire « Kolawole Olatubosun » et ensuite remplacer les voyelles nécessaires par les symboles appropriés que j'ai trouvés dans le programme. Généralement, le résultat final était l'un de "Kóláwọlé Ọlátúbòsún" ou "Kọláwọlé Ọlátúbọsún", chacun sans l'option permettant une combinaison de diacritiques et de sous-point sur une seule voyelle, entraînant une mauvaise représentation tonale des noms.

Occasionnellement, des raccourcis ont été trouvés. Il existait des applications tierces de marquage tonal qui permettaient d'écrire le nom de l'une ou l'autre manière, puis d'appliquer le dernier diacritique comme une annexe. C'était une solution temporairement satisfaisante qui se désagrégeait généralement lorsque le document était transféré d'une plateforme à une autre, peut-être de Doc à PDF. Parfois, même au sein de la même plateforme, le document est enregistré, puis transféré via une clé USB à un autre ordinateur peut-être pour l'impression, ou envoyé à un nouvel utilisateur pour lecture, et alors, au lieu des diacritiques appliqués, on se retrouvait face à des cases. Parfois, c'étaient les voyelles qui se transformaient en cases, rendant le texte illisible. C'était pire quand le document entier était en Yorùbá, et qu'il avait fallu des jours et d'innombrables heures pour l'assembler via cette option Insertion > Caractères spéciaux, lente et laborieuse, pour qu'au final le lecteur visé soit incapable de comprendre le document tout entier désormais rempli de cases. Ce fut un cauchemar pour les devoirs de classe, les dissertations et les longs essais.

Mais c’était au début des années 2000, et cela était lié aux applications de traitement de texte, une difficulté qui serait plus tard classée par Osborn, Anderson et Kodama (2008), qui, adaptant une typologie de Taylor (2000), ont classé les orthographes africaines à base latine en cinq catégories selon les exigences qu’elles imposent en matière d’encodage et de rendu. Il a placé Yorùb, à côté d'Igbo, dans la catégorie 4: orthographes écrites en latin étendu qui nécessitent en outre la combinaison de diacritiques. Selon eux, cette catégorie introduisait des difficultés d'entrée, de couverture de police et de rendu que les catégories inférieures ne rencontraient pas. Ils ont identifié le placement diacritique comme le plus persistant de ceux-ci. Ainsi, ce que j'ai vécu en 2001 comme un malheur local de l'informatique nigériane était en fait une propriété structurelle reconnue de la position de l'orthographe dans l'architecture de codage, décrite lors de la propre conférence du Consortium près de deux décennies avant cet article. Cela reste non résolu.

Écrire sur Internet présentait ses propres défis. L'un des problèmes notables que j'ai trouvés lorsque j'ai commencé à utiliser Twitter était que le nombre de 140 caractères à l'époque voyait les nouveaux diacritiques comme des caractères séparés. Ainsi, un nom comme « Kọla » comptait pour quatre caractères, tandis que « Kọ́lá » en comptait six, à cause des deux marques de ton supplémentaires sur les voyelles. Cela posait également problème, car cela limitait le nombre de mots qui pouvaient être écrits en Yorùbá sur la plateforme si l'on choisissait d'écrire uniquement dans cette langue. Lorsque j'ai dirigé une équipe en 2011 pour inciter Twitter à permettre la traduction de la plateforme en Yorùbá, ce n'était pas l'un des problèmes soulevés dans la campagne, mais cela aurait dû l'être. Même si on pouvait utiliser Twitter lui-même en Yorùbá, l'espace pour écrire était encore assez limité en raison du nombre de caractères sur les marques de ton. Ce problème, j'ai également trouvé, lié à Unicode.

Le rendu des polices de caractères présente une troisième catégorie de défaillance, distincte des problèmes de comptage des caractères et de transfert décrits ci-dessus.

Trouver ses marques de ton transformées en cases était déjà un problème en soi. Dans d'autres cas, les signes diacritiques sont restés corrects, mais ont été déplacés vers une voyelle différente de celle sur laquelle ils se trouvaient lorsqu'ils ont été appliqués pour la première fois. À titre d'exemple pratique, sept paragraphes plus haut, où j'ai écrit que j'ai trouvé que si j'ai changé la police à EB Garamond, il ressemble à ceci avec les lignes verticales sous le premier o et e ayant déplacé du centre de la voyelle à son côté, et changer l'apparence et les caractères. J'ai découvert plus tard que ce type de problème était dû à des problèmes de conception de la police. Mais comme les polices ne peuvent être conçues que pour les voyelles déjà codées par Unicode, je me retrouve de nouveau face à Unicode et à sa décision d’appliquer des marques précomposées plutôt que séquentielles.

## Caractères pré-composés et normalisation Unicode

Pour comprendre pourquoi les problèmes décrits ont persisté au cours des décennies de publication numérique en Yorùbá, je décris deux concepts techniques: les caractères précomposés et la normalisation Unicode.

Un caractère précomposé est un point de code Unicode unique qui représente une lettre de base avec un ou plusieurs signes diacritiques déjà combinés. Le caractère ó (U+00F3) est un caractère précomposé : il est codé comme une seule unité, et non comme la lettre o (U+006F) suivie d'un accent aigu combinant (U+0301). Les caractères précomposés sont rendus de manière prévisible sur toutes les plates-formes, voyagent correctement entre les applications et sont comptés comme des caractères uniques par un logiciel qui compte les caractères. Les caractères qui causent le plus de difficultés aux écrivains Yorùbá, par exemple ọ́ (o ouvert avec accent aigu), ọ̀ (o ouvert avec accent grave), ẹ́ (e ouvert avec accent aigu), et ẹ̀ (e ouvert avec accent grave), n'existent pas en tant que caractères précomposés dans Unicode. Ils doivent être construits en combinant un caractère précomposé existant (ọ, U+1ECD ; ou ẹ, U+1EB9) avec une marque de ton combinante distincte (U+0301 pour l'accent aigu ; U+0300 pour l'accent grave). Cette séquence de combinaison est ce qui cause les échecs d'affichage décrits ci-dessus : c'est-à-dire que les deux éléments peuvent se séparer sur différentes plateformes, la marque combinante peut s'attacher au mauvais caractère, ou la séquence peut être comptée comme deux caractères plutôt qu'un seul.

La normalisation Unicode est le processus par lequel un texte Unicode est converti en une forme canonique afin d'assurer une comparaison et un traitement cohérents. La forme de normalisation appropriée pour le Web et les documents est la NFC (décomposition canonique suivie d'une composition canonique), qui est la forme préférée des navigateurs Web, des traitements de texte et de la plupart des plateformes numériques. Sous NFC, les caractères précomposés sont conservés en tant qu'unités uniques, et les séquences de combinaison qui ont un équivalent précomposé sont converties en cet équivalent. La contrainte critique est la suivante : la table de normalisation NFC est figée. Aucun nouveau caractère précomposé ne peut y être ajouté (Consortium Unicode, n.d.-a). Les combinaisons ọ́, ọ̀, ẹ́ et ẹ̀ n'apparaissent pas dans la table de composition NFC et ne peuvent y être ajoutées sans un changement de la politique d'Unicode.

La raison technique de leur absence n'est pas que de telles combinaisons sont impossibles en principe. Unicode encode déjà des lettres comparables comme ệ (U+1EC7) et ộ (U+1ED9) en vietnamien en tant que caractères précomposés uniques dont les décompositions canoniques sont ẹ (U+1EB9) et ọ (U+1ECD) suivies d'un circonflexe combinant ; et NFC compose ces séquences en points de code uniques. Les quatre caractères Yorùb n'ont tout simplement jamais été encodés, et ils ne peuvent pas être utilement encodés maintenant. La politique de stabilité de normalisation garantit que le texte normalisé sous une version d'Unicode reste normalisé sous toutes les versions ultérieures (Unicode Consortium, version actuelle). Tout caractère précomposé ajouté après la fixation du tableau de composition doit donc être répertorié comme une exclusion de composition, dans la catégorie "post composition version" (Davis & Whistler, version actuelle ; Unicode Consortium, 2024, DerivedNormalizationProps.txt), afin que NFC le décompose plutôt que de le produire, et que la séquence combinante reste la forme normalisée. Pour cette raison, le Consortium n'encode pas de nouvelles lettres latines précomposées du tout. Ainsi, le vietnamien, dont les lettres ont été encodées avant la fixation du tableau, a reçu des points de code uniques pour ses diacritiques empilés, et le Yorùbá, dont les lettres équivalentes ne l'ont pas été, ne peut pas en avoir. Ainsi, le problème n'est pas une impossibilité technique en tant que telle, mais un décalage de calendrier et de politique, qui est une conséquence de la prise en compte inadéquate des besoins des langues africaines tonales.

## Quelques exemples pratiques

Je présente ici les différentes façons dont les diacritiques ont été présentées sur les couvertures de livres en Yorùbá au fil des ans.

p10-01.png

Figure 2 : Couverture de Egúngún Àmọng the Ọ̀yọ́ Yorùbá (1980), montrant des diacritiques dessinés à la main appliqués après la composition typographique. Source : Collection de l'auteur.

p11-01.png

Figure 3 : Un texte yorùbá publié, montrant des diacritiques dessinés à la main appliqués après la mise en page. Source : Àwọn Òwe Àti Àkànlò Èdè Yorùbá (1999) par Gbadé Aládéòjẹ̀bi (Collection de l'auteur.)

p12-01.png

Figure 4 : Couverture de Yorùbá fún Ilé-Ẹ̀kọ́ Gíga (1979), avec des voyelles précomposées correctement rendues. Une rareté. Source : Collection de l'auteur.

p13-01.png

Figure 5 : Couverture de Orúkọ Àmútọ̀runwá (1986) Source : Collection de l'auteur.

Pas besoin d'une combinaison de sous-points et de marques de ton parce qu'aucun des mots et des noms écrits là, du titre du livre au nom de l'auteur, ne l'exigeait. Une coïncidence fortuite.

p14-01.png

Figure 6 : Couverture de Ìjàpá Tìrókò (1973), montrant un titre et un nom d'auteur ne nécessitant aucune combinaison de marques de ton et de sous-points. Source : Collection de l'auteur.

Tous les livres publiés en Yorùbá sont pour la plupart tombés dans ces quatre catégories.

## L'orthographe rencontre la technologie en ligne

En septembre 2019, j'ai débuté une bourse de recherche Chevening à la British Library et j'ai commencé à manipuler des livres qui couvrent toute l'étendue de l'histoire publiée de la langue yorùbá. Le plus ancien livre du catalogue de la Bibliothèque pour le yorùbá est le Vocabulaire de 1843 de Samuel Àjàyí Crowther mentionné précédemment, ce qui signifie que mon travail a couvert tout l'éventail de l'édition en langue yorùbá, depuis les premiers jours de son orthographe incohérente jusqu'à l'époque moderne (Túbọ̀sún, 2022).

Parce que les personnes chargées de la création des premiers enregistrements à la Bibliothèque n'étaient pas des locuteurs natifs du yorùbá, et que les diacritiques tonaux ne leur étaient pas toujours familiers dans un contexte de locuteurs de l'anglais, elles ne savaient pas toujours quand une mauvaise application de diacritiques transformait un titre par ailleurs familier en un méli-mélo de symboles flottants, comme en témoigne cet exemple d'entrée notoire ci-dessous :

p15-01.png

Figure 7: entrée du catalogue de la British Library montrant des diacritiques déplacés sur des consonnes plutôt que des voyelles dans le nom de l'auteur b Arbodu. Source: catalogue de la British Library.

Dans cet exemple, le nom de l'auteur, qui aurait dû être écrit Ṣóbọ̀ Aróbíodu, sans diacritiques flottant autour d'une consonne et sous elle au lieu d'une voyelle.

Ou le suivant, où au lieu du sous-point habituel utilisé pour les voyelles Yorùbá, l'ogonek est substitué, peut-être parce qu'ils se ressemblent:

p15-02.png

Figure 8 : Entrée du catalogue de la British Library montrant l'ogonek substitué au point souscrit standard du Yorùbá dans imọlẹ, iṣẹ, ipinlẹ et ilẹ. Source : Catalogue de la British Library.

L'ogonek sous imọlẹ, iṣẹ, ipinlẹ et ilẹ apparaît précomposé avec les voyelles qui y figurent. Cette forme n'est pas utilisée dans l'orthographe standard du Yorùbá, mais elle a semblé suffire ici pour le but de catalogage.

Au cours de mon travail à la Bibliothèque, j'ai rencontré de nombreux autres exemples comme celui-ci, montrant l'ingéniosité improvisée des catalogueurs de la Bibliothèque qui aurait finalement causé des maux de tête dans la communauté linguistique Yorùbá. Dans ces deux exemples, le problème de l'absence de caractères précomposés avec le sous-point et les marques de ton ensemble a conduit à des problèmes qui auraient pu être évités.

Les catalogueurs n'étaient pas les seuls à blâmer. Pour des raisons de sécurité, le système de catalogage de la Bibliothèque est restreint à un ensemble d'applications approuvées, et celles-ci ont été conçues pour des langues bien dotées en ressources (anglais, français, allemand, arabe et autres), sans prévoir les combinaisons de marques de ton et de sous-points du yorùbá. Face à des caractères qu'ils ne pouvaient pas saisir, les catalogueurs improvisaient avec ce qui ressemblait le plus (Túbọ̀sún, 2022).

L’ogonek n’est pas le seul substitut. Ailleurs dans le même catalogue, le point souscrit est rendu par une cédille combinante (ȩkȩrin pour ẹkẹrin) et par une ligne verticale combinante souscrite (ko̩mo̩nwe, O̩lo̩run), cette dernière étant une survivance de l'ancienne pratique consistant à écrire le point souscrit comme un trait vertical court (Túbọ̀sún, 2022). Chacun est un point de code distinct, et aucun ne correspond à une requête tapée avec le point souscrit standard.

## L'Ex/cuse/plication d'Unicode et ses limites

La position officielle du Consortium Unicode est qu'aucune nouvelle combinaison de lettres latines précomposées ne sera ajoutée à la norme. La FAQ sur les caractères et les signes combinatoires indique que « la forme de normalisation NFC (la forme composée privilégiée pour une utilisation sur le Web) est figée — aucune nouvelle combinaison de lettres ne peut y être ajoutée » (Unicode Consortium, n.d.-a). L'annexe 15 de la norme Unicode précise que "le Consortium Unicode décourage fortement les nouvelles compositions" et a une "politique claire pour garantir la stabilité des formes de normalisation" (Davis & Whistler, version actuelle). Les politiques de stabilité du codage des caractères expliquent que cette contrainte est conçue pour assurer la rétrocompatibilité : une fois que le comportement de normalisation d'un caractère est fixé, il ne peut pas être modifié sans déstabiliser tout le texte encodé dans les versions précédentes du standard (Unicode Consortium, version actuelle).

En d'autres termes, pour l'écrivain Yorùbá, écrivez le ọ en premier, puis appliquez l'accent grave (`) ou aigu (´) ensuite. Ou écrivez le ò ou le ó d'abord, puis appliquez le point bas. Cette dernière option a été la source d'une grande partie de mes maux de tête en tant que premier cycle et plus tard en tant que chercheur. Comment décidez-vous, par exemple, si le sous-point était un point ou une ligne ? En yorùbá manuscrit, le choix était généralement insignifiant. Mais sur l'ordinateur, où chacun était reconnu comme un caractère différent et traité comme tel dans les résultats de recherche, c'était une limitation beaucoup plus grave et une cause de confusion.

La justification avancée par Unicode laisse sans réponse la question de savoir pourquoi la création de points de code véritablement nouveaux et distincts (non pas des modifications de caractères existants, mais de nouveaux codages pour les caractères yorùbá spécifiques qui n'ont pas d'équivalents précomposés) ne peut pas être prise en compte pour le petit ensemble de caractères requis par la langue.

Osborn et al. (2008) soutiennent que les orthographes africaines basées sur le latin sont déjà couvertes par la norme Unicode, et que là où le support est insuffisant, la cause réside dans les polices et les anciens systèmes d'exploitation plutôt que dans le répertoire. Mais la couverture dans ce sens est une affirmation sur ce qui peut être représenté, pas sur ce qui survit à la représentation. Les échecs documentés ici se produisent parfois après que le texte a été correctement encodé ; lorsqu'il passe d'une application à une autre, lorsqu'il est compté, lorsqu'il est normalisé pour comparaison, et lorsqu'il est interrogé. Nous ne considérons pas qu'un tel problème soit résolu lorsqu'un standard encode une langue mais ne parvient toujours pas à rendre son texte stable et trouvable.

L'argument selon lequel la combinaison de séquences est adéquate a déjà été avancé, comme l'indiquent Osborn et coll. Au milieu des années 1990, l'African Language Resource Council, une initiative conjointe de l'African Studies Center et du Linguistic Data Consortium de l'Université de Pennsylvanie, a examiné à la fois une solution provisoire sur huit bits pour le latin étendu africain et l'ajout de nouveaux caractères précomposés à Unicode, mais a abandonné cet effort au motif que la prise en charge des diacritiques combinatoires s'améliorait. Ce que les prévisions ne prévoyaient pas, c'est que les échecs restants migreraient plutôt que de disparaître, du placement des glyphes à l'échange, au comptage des caractères, à la normalisation, à la collation et à la recherche. Le cas de la précomposition pour les orthographes africaines n'a donc jamais été rejeté sur le fond, mais reporté contre une attente qui a maintenant été partiellement infirmée, et il devrait être rouvert pour cette raison.

Unicode a depuis lors, après tout, trouvé les ressources et la volonté d’encoder des dizaines de milliers d’emojis, qui sont des caractères, et non des combinaisons d’emojis existants, depuis 2010, alors que les demandes des locuteurs de langues africaines tonales ayant des besoins orthographiques documentés ont été ignorées. C'est, comme le reconnaît la documentation propre du W3C, "un problème significatif d'I18N" qui affecte de manière disproportionnée les langues minoritaires et non européennes (W3C, n.d.).

Il est difficile de mesurer dans quelle mesure cette limitation a conduit à l'utilisation accrue du yorùbá écrit sans diacritiques dans les écrits formels et informels au fil des ans, un phénomène que McCulloch (2019) documente plus largement comme caractéristique de la communication numérique informelle, et que van Esch et al. (2019) qualifient d'« orthographes en ligne » dans le contexte des langues africaines. La même pression est visible chez les auteurs nigérians en anglais, qui omettent fréquemment les diacritiques des mots yorùbá intégrés dans leurs écrits (Túbọ̀sún, 2018b ; Túbọ̀sún, 2016b).

Face à une infrastructure numérique qui ne permet pas d'accueillir des diacritiques précomposés appropriés, les utilisateurs élaborent souvent des orthographes phonétiques ad hoc. En insérant des lettres étrangères comme « h », « r » ou « y », ils tentent d'imposer une approximation phonétique fondée sur l'anglais de la longueur des voyelles du yorùbá, des voyelles ouvertes et des contours tonaux. Dans le Yorùbá en ligne aujourd'hui, il n'est pas rare de trouver des noms personnels adaptés en formes comme celles-ci, tirées de profils Facebook réels :

Horlawlahday (Ọlọ́ládé)

Fhamuyiwah (Fámúyǐwá)

Horlarwahley (l'wlé)

Ari Ke Adey (Àríkẹ́ Adé)

Harderyemi (Adéyẹmí)

Har Yor Thomih (Ayọ̌tọ̀mí)

Horlalehkan (Ọlálékan)

Adeybaryor (Adébáyọ̀)

Horlatoye (Ọlátóyè).

Les orthographes formelles sont mises entre parenthèses, non incluses dans le profil Facebook original.

Sur Twitter aujourd'hui, l'utilisation de « wayrey/wayray » pour « wèrè » (fou), ou « shior » pour « ṣíọ̀ » (sifflement) ou « jor » pour « jọ̀ọ́ » (s'il vous plaît) est devenue courante, à la grande consternation de ceux attachés à l'orthographe formelle (bien que j'aie soutenu que nombre de ces adaptations informelles méritent d'être comprises comme une navigation ingénieuse d'un système contraint). Selon van Esch et al. (2019), certaines communautés linguistiques d'Afrique de l'Ouest ont choisi de rédiger leurs notes à la main, de les photographier et d'envoyer ces photos les unes aux autres via des applications de chat, en raison de l'absence de la technologie requise pour leurs langues. Celles-ci ne remplacent pas le besoin d'une orthographe formelle ; ainsi, les outils pour écrire formellement devront continuer à être disponibles.

## Les solutions actuelles

En 2016, le Yorùbá Names Project a publié une application de marquage tonal pour Mac et Windows. Cela fonctionne dans les limites actuelles de la précomposition diacritique. Les utilisateurs devraient écrire la voyelle avec le point souscrit (par ex. ọ) puis ajouter la marque de ton au-dessus (par ex. ọ́ ou ọ̀) en utilisant des combinaisons de touches sur leur ordinateur. Il s'est avéré facile à utiliser et a été téléchargé et partagé des centaines de fois au sein de la communauté d'écriture yorùbá. Mais le problème de la transférabilité est resté. Lorsque, en 2018, j'ai écrit un article journalistique pour le Guardian au Nigeria sur la démolition d'un Monument National, j'ai été surpris et horrifié de constater que toutes les voyelles marquées de tons dans l'article, publié dans la version imprimée du journal, s'étaient transformées en caractères illisibles et en cases. La version que j'ai publiée sur mon blog Wordpress n'avait pas subi le même sort, bien que j'aie utilisé le même logiciel de marquage des tons.

En 2018, Google a dévoilé son application de saisie de clavier Gboard. (van Esch et al. 2019). Lorsque j'ai travaillé chez Google au milieu de l'année 2016, j'ai aidé à contribuer mon expertise de la langue Yorùbá à la création de la base de "voyelles précomposées" utilisées pour le Yorùbá et d'autres langues nigérianes sur la plateforme. Ce n'était pas exhaustif, hélas, donc les mises à jour futures devront élargir cette contribution initiale. J'utilise « précomposé » entre guillemets parce que, même si les voyelles apparaissent précomposées sur les téléphones mobiles, elles ne le sont en réalité pas selon le standard Unicode, et souffrent souvent des mêmes problèmes listés plus tôt sur les plateformes internet — le problème de compter les diacritiques comme des caractères, par exemple. Je n'ai pas vu ses caractères se transformer en boîtes, cependant, mais cela pourrait être parce que je n'ai jamais utilisé le clavier Gboard pour écrire des essais plus longs.

D'autres applications de clavier, telles que SwiftKey, tentent également de prendre en charge le yorùbá. Bien que je n'aie pas personnellement testé ce logiciel, le consensus technique suggère qu'il repose sur le même système sous-jacent que Gboard, en s'appuyant sur des caractères non précomposés pour rendre les voyelles marquées.

Les voyelles ouvertes à marquage de contour (ọ̌, ộ, ẹ̌, ệ), qui ne pouvaient auparavant être saisies avec aucun outil de clavier, sont désormais disponibles via l'extension WriteYoruba décrite dans Túbọ̀sún (2026).

p19-01.png

Figure 9 : Une capture d'écran du site Web personnel de l'auteur, montrant des anomalies de police résultant de l'emploi des diacritiques.

## Le problème de recherche

L'absence de solutions pertinentes à ce problème a contribué à la frustration des utilisateurs de la langue sur Internet, et cela ne se limite pas au yorùbá. Des diacritiques incorrects sur les couvertures de livres sont une impolitesse envers la langue et une irritation pour le lecteur. Mais lorsqu'ils sont trouvés dans un index électronique, ils sont un obstacle à l'accès. Le même échec se produit partout où le texte yorùbá est mis en correspondance plutôt que simplement affiché : comme dans les bases de données académiques et les services de résumé, dans les champs de nom d'auteur des index de citations et des systèmes d'identification des chercheurs, dans les archives des plateformes sur lesquelles la langue est désormais la plus activement écrite. Un chercheur qui publie sous un nom correctement marqué est susceptible d'accumuler ce nom de manière incohérente à travers les index, dont certains stockent la séquence de combinaison, d'autres une forme dépouillée, d'autres encore une forme mutilée, et aucun d'entre eux ne reconnaît de manière fiable qu'il s'agit de la même personne.

Il y a une conséquence finale de tout cela. Les entrées du catalogue de la British Library reproduites ci-dessus en tant que figures 7 et 8 y ont été proposées comme exemples de corruption orthographique, où un titre interrogé est introuvable en raison d'un mauvais diacritique. Un lecteur qui interroge le nom de l'auteur dans sa forme correcte, Ṣóbọ̀ Aróbíodu, ne récupérera pas l'enregistrement de 1907, car la chaîne contenue dans le catalogue n'est pas ce nom, et un lecteur qui interroge imọlẹ avec le sous-point standard ne récupérera pas l'enregistrement de Lijadu de 1901, car le caractère se trouvant dans ce champ est un ogonek et aucune règle d'équivalence ne relie les deux. Ce problème existe également sur Internet, où les résultats de recherche sont spécifiques à la forme exacte de la requête utilisée. Lorsque je recherche « Kọ́lá Túbọ̀sún », par exemple, seuls les résultats avec la correspondance exacte des signes diacritiques sont renvoyés. J'obtiens des résultats différents lorsque je recherche plutôt "Kola Tubosun".

Les travaux récents sur la Restauration/Application Automatique des Diacritiques (Orife et al., 2020) ont également commencé à se concentrer sur une manière différente de naviguer parmi ces problèmes : l'application automatique des diacritiques par l'intelligence artificielle et l'entrée prédictive. Cela ne résoudra pas tous les problèmes actuels auxquels l'écriture en langue yorùbá est confrontée, mais cela pourrait rendre la vie un peu plus facile pour les utilisateurs de la langue sur l'ordinateur ou sur Internet.

## Conclusion

Les outils de saisie actuels, comme le clavier WriteYoruba, l'implémentation Gboard et les nouveaux systèmes de restauration des signes diacritiques (Orife et al., 2020), ont considérablement réduit le problème auquel les écrivains yorùbá étaient confrontés au début des années 2000. La situation est nettement meilleure qu'elle ne l'était. Mais le déficit structurel identifié dans le présent document subsiste. Les écrivains yorùbá (ou les personnes qui essaient de publier dans la langue) ne peuvent toujours pas produire des caractères tonaux entièrement précomposés sous une forme qui se déplace de manière fiable sur toutes les plateformes sans obstacles importants. Et le problème de recherche, c'est-à-dire l'échec de la recherche sensible aux diacritiques à retourner des résultats cohérents, reste entièrement non résolu.

Cette situation n’est pas inévitable si des décisions spécifiques du Consortium Unicode, régulièrement défendues pour des raisons techniques, peuvent être revues. Ils ont des conséquences distributives, comme désavantager les langues qui nécessitent des diacritiques empilés tout en accueillant des langues et des systèmes de symboles comme les emoji, dont les besoins de codage sont plus directement satisfaits dans le cadre existant. Le W3C a reconnu qu'il s'agissait d'un problème d'internationalisation important (W3C, s.d.). Le Consortium Unicode a la capacité technique et l'autorité institutionnelle pour y remédier.

La voie la plus directe consiste en une proposition formelle Unicode pour les encodages précomposés des quatre caractères principaux Yorùbá actuellement non représentés : ọ̀ (open-o avec accent grave), ọ́ (open-o avec accent aigu), ẹ̀ (open-e avec accent grave) et ẹ́ (open-e avec accent aigu). Les travaux futurs nécessiteront une documentation des besoins de la communauté linguistique, ainsi que des preuves de l'échec des séquences combinantes à répondre à ces besoins de manière cohérente sur différentes plateformes, ainsi qu'un engagement soutenu avec le Comité technique Unicode.

Le présent document, ainsi que les exemples documentés d’échec de rendu qu’il présente, se veulent une contribution à cette base de données probantes. La conception des polices de caractères, la normalisation des recherches et la restauration automatique des signes diacritiques sont des pistes de travail parallèles que la communauté des technologies de la langue yoruba poursuit activement. Une solution d'encodage pré-composée d'Unicode reste la solution la plus durable qui bénéficiera non seulement à Yorub, mais aussi aux nombreuses autres langues africaines tonales dont les auteurs sont confrontés au même problème structurel.

## Notes

1 Les noms d'auteurs dans cet article sont entièrement marqués pour le ton tout au long de cet article, à la fois dans le corps du texte et dans les références, y compris les tons de contour comme c'est le cas ici, suivant la notation défendue dans Túbọ̀sún (2026). Au lieu de noms non marqués comme Ogunbiyi, Oyeniyi, Oyetade, etc, ou de contours partiellement marqués comme Ògúnbíyì, Oyèníyì, Oyètádé, etc plus courants dans la littérature, j'utilise plutôt les formes entièrement marquées : Ògúnbíyǐ, Oyěníyì, Oyětádé. Un lecteur cherchant ces noms, bien sûr, devra encore utiliser les formes les plus courantes. Que cet article ne puisse pas citer ses propres sources en orthographe complète sans les rendre plus difficiles à trouver est l'un des arguments de cet article, reproduit dans la bibliographie.

2 ibid.

3 Le caron et l'accent circonflexe sont proposés comme marqueurs orthographiques de contour dans Túbọ̀sún (2026).

4 Twitter a doublé cette limite à 280 caractères en novembre 2017 et a été rebaptisé X en 2023, avec une limite de caractères encore plus longue, mais le problème de comptage des caractères diacritiques a persisté indépendamment de ceux-ci.

5 Il n'a fallu que deux ans, mais Twitter est enfin traduit en Yorùbá https://techcabal.com/2014/11/14/twitter-yoruba/

6 Voir un essai plus long sur ce problème sur le blog d’Orisha Image, https://www.orishaimage.com/blog/yorubapublishing (n’est plus en ligne; archivé à https://web.archive.org/web/20190329102140/https://www.orishaimage.com/blog/yorubapublishing).

7 Dans un échange public sur Twitter/X en mai 2020 (archivé à https://twitter.com/CharlotteBuff/status/1260251633268686849), un employé d’Unicode a confirmé cette position, déclarant que les caractères précomposés pour Yorùbá ne seraient pas ajoutés. L'échange est cité ici comme une déclaration documentée de la position du Consortium plutôt que comme une publication officielle.

8 La politique est documentée dans un tweet public à l’adresse https://twitter.com/CharlotteBuff/status/1260265665879031808?s=20

9 Un clavier spécialement conçu permet aux locuteurs de yoruba et d’igbo de taper leurs langues https://rising.globalvoices.org/blog/2016/09/26/a-specially-designed-keyboard-allows-yoruba-and-igbo-speakers-to-type-their-languages/

10 La série journalistique en trois parties que j'ai publiée dans The Guardian peut également être trouvée sur mon blog, en commençant ici : http://www.ktravula.com/2016/09/demolishing-history/

11 Un article complémentaire (Túbọ̀sún, 2026) propose le caron et l'accent circonflexe comme marqueurs orthographiques de contour pour des caractères supplémentaires non encore encodés ; l'argument de la précomposition s'applique également à ces formes.

## Références

Àjàyí, J.F. Adé. (1960). "How Yoruba was Reduced to Writing". Odu: A Journal of Yoruba, Ẹdo and Related Studies, (8): 49–58.

Akinlabí, A. (2004). The sound system of Yorùbá. In N. S. Lawal, M. N. O. Sadiku, & A. Dọ̀pámú (Eds.), Understanding Yoruba life and culture (pp. 453–468). Africa World Press.

Awóbùlúyì, O. (1978). Essentials of Yoruba grammar. Oxford University Press.

Bámgbóṣé, A. (1965). Yoruba orthography: a linguistic appraisal with suggestions for reform. Ibadan University Press.

Bámgbóṣé, A. (1966). A grammar of Yoruba. Cambridge University Press.

Bámgbóṣé, A. (1983). Yoruba orthography. Ibadan University Press.

Brandon, George Edward. (2008). "From Oral to Digital: Rethinking the Transmission of Tradition in Yorùbá Religion." In Orisha Devotion as World Religion, edited by Jacob K. Olúpọ̀nà and Terry Rey, 448–469. Madison: University of Wisconsin Press.

Crowther, Samuel Àjàyí. (1843). A Vocabulary of the Yoruba Language: Part I English and Yoruba; Part II Yoruba and English: to which Are Prefixed Grammatical Elements of the Yoruba Language. London: Church Missionary Society.

Davis, M., & Whistler, K. (current version). Unicode normalization forms (Unicode Standard Annex #15). Unicode Consortium. https://unicode.org/reports/tr15/

van Esch, D., Sarbar, E., Lucassen, T., O'Brien, J., Breiner, T., Prasad, M., Crew, E., Nguyen, C., & Beaufays, F. (2019). Writing across the world's languages: Deep internationalization for Gboard, the Google Keyboard. arXiv preprint arXiv:1912.01218. https://arxiv.org/abs/1912.01218

McCulloch, G. (2019). Because Internet: Understanding the New Rules of Language. Penguin.

Ògúnbíyǐ, Isaac Adéjọjú. (2003). The search for a Yoruba orthography since the 1840s: Obstacles to the choice of the Arabic script. Sudanic Africa, 14, 77–102.

Ọlátúbọ̀sún, K. (2012). Studies of initial tonal acquisition by American English speakers learning Yoruba [Master's thesis, Southern Illinois University Edwardsville]. Zenodo. https://zenodo.org/records/20833023

Orife, I., Adélaní, D., Fasubaa, T., Williamson, V., Oyěwùsì, W., Wahab, O., & Túbọ̀sún, K. (2020). Improving Yorùbá diacritic restoration. arXiv preprint arXiv:2003.12855. https://arxiv.org/abs/2003.12855

Osborn, D., Anderson, D., & Kodama, S. (2008). Support for modern African languages and scripts in Unicode/ISO 10646: Where are we today? Paper presented at the 32nd Internationalization and Unicode Conference, San Jose, California, September 10, 2008.

Oyěníyì, Bùkọ́lá. (2016). "Oral Tradition" in Encyclopedia of the Yorùbá, edited by Toyin Falola and Akintunde Akinyemi, 255–256. Indiana University Press.

Pulleyblank, Douglas. (2004). A note on tonal markedness in Yoruba. Phonology, 21(3), 409–425. https://doi.org/10.1017/S0952675704000326

Taylor, C. (2000). Typesetting African languages: An investigation [Self-published report]. Internet Archive. https://archive.org/details/TypesettingAfricanLanguages

Túbọ̀sún, K. (2016a). WriteYoruba: A keyboard input system for Yorùbá and Igbo. YorubaName.com. https://writeyoruba.com

Túbọ̀sún, K. (2016b, August 22). A diligent retelling: Reading Teju Cole's essay collection. ktravula. https://www.ktravula.com/2016/08/a-diligent-retelling-reading-teju-coles-essay-collection/

Túbọ̀sún, K. (2018a). "The Web Alternative, Dimensions of Literacy, and Newer Prospects for African Languages in Today's World." In Languages, Worlds and Action. Linguapax International. https://www.linguapax.org/wp-content/uploads/2020/02/Linguapax_Review_2018_revisio%CC%81MC-com-plet-1.pdf

Túbọ̀sún, K. (2018b, April 17). On African languages and literature: Lessons from Korea [Talk transcript]. Agbowó. https://agbowo.org/2018/04/17/on-african-languages-and-literature-lessons-from-korea-kola-tubosun/

Túbọ̀sún, K. (2020, September 2). Yorùbá orthography from Àjàyí Crowther to date: Through the collection items at the British Library: Progress and problems [Conference presentation]. 'How Should We Write Yorùbá?' British Library Webinar, London. https://www.youtube.com/watch?v=HDn2ou7umxs

Túbọ̀sún, K. (2022). An overview of the British Library Yorùbá language collection. Africa Bibliography, Research and Documentation, 1, 47–62. https://doi.org/10.1017/abd.2022.3

Túbọ̀sún, K. (2026). Marking contour tones in Yorùbá: A typographic and computational proposal. arXiv preprint arXiv:2609.38627. https://arxiv.org/abs/2609.38627

Túbọ̀sún, K., Olúòkun, A., Adéwuyì, H., & Adérẹ̀mí, D. (2026). A situational speech synthesizer for Yorùbá: System design, phonological rule architecture, and orthographic extensions for contour tones. arXiv preprint arXiv:2607.18317. https://arxiv.org/abs/2607.18317

Unicode Consortium. (n.d.-a). FAQ: Characters and combining marks. https://unicode.org/faq/char_combmark.html

Unicode Consortium. (current version). Unicode character encoding stability policies. https://www.unicode.org/policies/stability_policy.html

Unicode Consortium. (2024). DerivedNormalizationProps.txt. https://www.unicode.org/Public/UCD/latest/ucd/DerivedNormalizationProps.txt

W3C. (n.d.). I18N/CanonicalNormalizationIssues. https://www.w3.org/wiki/I18N/CanonicalNormalizationIssues

Yip, M. (2002). Tone. Cambridge University Press.
