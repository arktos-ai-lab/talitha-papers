> Machine translation (fr) of "Using Semi-automated Term Extraction for IsiNdebele Health Terminology" by Nomsebenzi Malele, Sonja Bosch, https://lexikos.journals.ac.za/pub/article/view/1926, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utilisation de l’extraction semi-automatisée de termes pour la terminologie sanitaire en isiNdebele

Nomsebenzi Malele, Sonja Bosch

**Affiliations**  
Nomsebenzi Malele, Department of African Languages,  
University of South Africa, Pretoria, South Africa  
() (https://orcid.org/0000-0001-8384-7853)  
and  
Sonja Bosch, Department of African Languages,  
University of South Africa, Pretoria, South Africa  
() (https://orcid.org/0000-0002-9800-5971)

## Résumé

L'isiNdebele, également connu sous le nom d'isiNdebele du Sud, dispose de peu de ressources linguistiques et de terminologie spécialisée, surtout lorsqu'on le compare aux autres membres de la famille de langues Nguni. Cette étude explore donc les moyens de remédier à la pénurie de terminologie spécialisée en isiNdebele en utilisant des méthodes d'extraction de termes semi-automatiques. L'accent est mis sur la terminologie médicale, destinée à la communication avec les profanes plutôt qu'entre experts du domaine de la santé. Des méthodes semi-automatiques d'extraction de terme sont employées, combinant l'identification manuelle et l'extraction des données des corpus disponibles avec l'utilisation d'un outil logiciel nommé WordSmith Tools (WST). L'étude illustre la nécessité d'utiliser toutes les fonctions du WST, car elles se complètent mutuellement. Les termes négligés par une fonction peuvent être capturés par une autre. Par exemple, tandis que la fonction KeyWords n'a identifié qu'un nombre limité de termes dans cette recherche, l'identification manuelle s'est avérée plus fructueuse. Il est intéressant de noter que la fonction Concord s’est révélée particulièrement efficace pour identifier un plus grand nombre de termes. L'utilisation du WST dans cette recherche met en lumière la viabilité des études basées sur des corpus, même pour des langues peu dotées en ressources comme l'isiNdebele. Par conséquent, compte tenu des ressources limitées disponibles pour isiNdebele, en particulier l'absence de dictionnaires spécialisés, cette collection de termes de santé illustre les candidats idéaux pour l'inclusion dans un dictionnaire général.

## Mots-clés

ISINDEBELE, EXTRACTION DE TERMES PILOTÉE PAR CORPUS, CORPUS MÉDICAUX, LANGUE DE SPÉCIALITÉ (LSP), LANGUE DE USAGE GÉNÉRAL (LGP), OUTILS WORDSMITH, LISTE DE MOTS, MOTS CLÉS, CONCORDANCE, EXTRACTION SEMI-AUTOMATIQUE

Irhunyezorhubhululo: Ukusebenzisa Indlela Yemitjhini Nezandla Ukutsomula Itheminoloji yesiNdebele Yezamaphilo. IsiNdebele, esibuye saziwe ngokobana siNdebele seSewula, sitlhayelelwa khulu mithombo yelimi kanye netheminoloji ekhethekileko khulukhulu, lokha umuntu nakasimadanisa namanye amalimi wabeNguni, isiNdebele esiyingcenye yawo. Ngalokho irhubhululweli lihlola iindlela zokuhlangabezana nalokhu kutlhayela kwetheminoloji ekhethekileko esiNdebeleni. Lokhu kwenziwa ngokusebenzisa iindlela zokutsomula amathemu kusetjeniswa imitjhini nezandla. Umnqopho werhubhululweli usetheminolojini yezamaphilo. Kuhloswe bona imikhulumiswano ibe lula hlangana nabantu abangasi lilitho kunokobana kube nemi-

khulumiswano elula hlangana nabocwephetjhe bomkhakha wezamaphilo. Njengombana sekuveziwe ngehla ukobana kusetjenziswa indlela yokutsomula amathemu ngomtjhini nangezandla, kilelirhubhululo, umtjhini osetjenzisweko ubizwa bona yiWordSmith Tools. Lelirhubhululo litjengisa ukuqakatheka kokusetjenziswa kwawo woke amathulusi weWordSmith Tools (WST) ngombana, womathathu aphelelisana kuhle khulu. Lokho kutjho bona amathemu angakhange alemukwe ngelinye ithulusi, ayalemukwa ngelinye. Isibonelo, njengombana iKeyWords ikghone ukulemuka amathemu ambalwa kangaka, ithulusi iConcord lona likwazile ukulemuka amathemu amanengi ngendlela erarako. Ukusetjenziswa kwe-WST kilelirhubhululo kuveza ngokusobala ukusebenza kuhle kwerhubhululo elisunduzwa yikhophasi nemalimini atlhayelelwa ziinstjenziswa njengesiNdebele. Ngalokho lokha nawutjhejisisa ukutlhayelelwa kwelimeli zizinto ezifana neenhlathululimezwi ezikhethekileko, lokhu kubuthelelwa kwamathemu wezamaphilo kuveza lawo mathemu angahle afakwe kusihlathululimezwi esivamileko.

Amagama aqakathekileko : ISINDEBELE, UKUTSOMULWA KWAMATHEMU OKUSUNDUZWA YIKHOPHASI, IKHOPHORA YEZAMAPHILO, ILIMI LOMNQOPHO OKHETHEKILEKO (LSP), ILIMI LOMNQOPHO OVAMILEKO (LGP), IWORDSMITH TOOLS, IWORD LIST, IKEYWORDS, ICONCORDANCE, UKUTSOMULA NGOMTJHINI NANGEZANDLA

## 1. Introduction et contexte

L'IsiNdebele, également connu sous le nom de Ndebele du Sud (ISO 639-3 : ndl) 1, est l'une des douze langues officielles d'Afrique du Sud et est principalement parlé dans l'ancienne région kwaNdebele du Mpumalanga. Il appartient au groupe des langues Nguni qui comprend l'isiZulu (zul), l'isiXhosa (xho), le Ndebele du Zimbabwe (nde) et le Siswati (ssw). L'IsiNdebele présente une complexité morphologique basée sur un système robuste de classes nominales entraînant l'utilisation extensive de préfixes et de suffixes. Ces éléments morphologiques jouent un rôle crucial dans la formation du sens des mots et des phrases. Dans les langues nguni, une orthographe conjonctive est employée, caractérisée par une représentation sans faille et interconnectée des éléments linguistiques (Taljard et Bosch 2006 : 432-433), tandis que le groupe des langues sotho, y compris le Sesotho sa Leboa (également connu sous le nom de Sotho du Nord ou Sepedi), emploie une orthographe disjonctive qui introduit des limites distinctes entre les unités linguistiques.

Bien qu’il s’agisse d’une langue parlée établie depuis longtemps, l’isiNdebele n’a reçu un statut écrit complet qu’en 1985, lorsqu’il a été introduit pour la première fois dans les salles de classe. Avant 1985, c'était l'isiZulu plutôt que l'isiNdebele qui était la langue d'enseignement pour les enfants du peuple Ndebele. En 1996, la langue a été examinée pour la première fois comme matière pour le baccalauréat (Jiyane 1994: 1). En comparaison avec les autres langues officielles, surtout celles de la famille de langues Nguni, l'isiNdebele est mal loti en termes de ressources linguistiques. Il n'y a pas de dictionnaire de langue à des fins spécifiques (LSP) disponible pour isiNdebele. Seuls des dictionnaires à usage général (LGP) existent, indiquant la rareté de la terminologie spécialisée en isiNdebele.

La terminologie joue un rôle crucial en lexicographie car elle façonne la précision et la clarté avec lesquelles les dictionnaires et autres ressources lexicales transmettent le sens.

En raison de la rareté des ressources linguistiques et lexicographiques, les dictionnaires généraux pourraient, selon Gouws et Prinsloo (2005: 61), inclure une sélection plus large de termes provenant de domaines spécialisés clairement définis. Le traitement de ces termes devrait être adapté aux profanes qui les rencontrent dans la communication quotidienne, plutôt qu'aux experts d'un domaine spécifique. En outre, l'évolution de la terminologie reflète les changements dans la langue et la société, influençant la façon dont les nouveaux mots sont incorporés et définis. Ainsi, un examen attentif de la terminologie est essentiel pour maintenir la pertinence et l'utilité des œuvres lexicographiques.

En outre, le manque de terminologie standardisée a un effet néfaste sur la croissance d'une langue car cela signifie qu'aucun nouveau terme n'est créé. Finlayson et Madiba (2002 : 53) soutiennent que pour que la terminologie d'une langue se développe, une intellectualisation doit avoir lieu. Ils soutiennent que grâce à cette technique, les langues africaines sous-développées se développeront plus rapidement, et leur terminologie portera tout le poids de la rigueur scientifique et de la clarté. En outre, ils (ibid.) soulignent que l’intellectualisation garantit que la langue change d’une manière qui lui donne la capacité de transmettre et de communiquer tous les types de connaissances dans tous les domaines de la vie. L'inclusion de la terminologie de domaines spécialisés bien définis dans les dictionnaires généraux garantit que les dictionnaires reflètent l'usage actuel et précis de la langue dans un domaine particulier. Cette approche est essentielle pour maintenir les dictionnaires à jour et pertinents, en particulier dans les disciplines en rapide évolution.

C'est dans ce contexte que la présente étude examine le rôle de l'extraction de termes basée sur des corpus pour combler les lacunes lexicographiques créées par le manque de termes, avec un accent particulier sur les termes de santé en isiNdebele. La recherche établit également le succès des outils WordSmith (WST) dans l'identification des termes dans une langue avec une telle orthographe conjonctive et la mesure dans laquelle le WST réduit le travail manuel.

Dans la section suivante, une vue d'ensemble des recherches similaires menées dans d'autres langues africaines sera examinée. L'accent sera mis sur les types et les tailles des corpus utilisés, sur le fait de savoir si les corpus étaient écrits ou oraux, et sur le fait de savoir si l'extraction et l'analyse des termes ont été effectuées manuellement ou à l'aide d'outils logiciels. Cela sera suivi d'une description des ressources utilisées dans cette étude. Une présentation de la méthodologie utilisée pour l'extraction des termes de la terminologie de la santé isiNdebele, une description des résultats et des recommandations seront données. Enfin, une conclusion et des suggestions pour les recherches futures seront présentées.

## 2. Travaux connexes

L'accent est mis dans cette section sur l'extraction semi-automatique de termes réalisée pour d'autres langues africaines. Les types d'outils utilisés, la faisabilité, la praticité et les succès de diverses méthodologies intéressent cette étude, soulignant la nécessité de méthodes à la fois computationnelles et manuelles dans les activités terminologiques.

Taljard et De Schryver (2002) ont mené une étude pionnière sur l'extraction semi-automatique de termes à l'aide de logiciels de requête de corpus de base pour les langues africaines, en particulier le Sesotho sa Leboa. Ils ont utilisé trois fonctions de WordSmith Tools (WST) : WordList, KeyWords et Concord. Leurs résultats ont révélé que l'outil de requête de corpus a identifié avec succès 40 % des termes linguistiques multi-mots qui avaient été négligés manuellement. Cela a conduit à la conclusion que l'extraction semi-automatique de termes réduit considérablement les erreurs humaines, se révélant à la fois réalisable et pratique pour les langues africaines. Leurs résultats ont également souligné le fait que les êtres humains resteront toujours les juges finaux dans toute activité terminologique, que cette entreprise soit manuelle ou computationnelle.

S'appuyant sur les travaux de Taljard et De Schryver, Prinsloo (2015) a analysé des corpus en Sesotho sa Leboa, en anglais et en afrikaans pour évaluer l'efficacité des corpus restreints pour les entreprises lexicographiques. En utilisant le logiciel Sketch Engine, Prinsloo s'est concentré sur les fréquences et les collocations, découvrant que même les langues moins dotées en ressources avec des corpus limités et déséquilibrés pouvaient produire des résultats comparables à ceux des langues plus riches en ressources. Cette étude a remis en question la notion de "Big corpus", en faisant valoir que les résultats dans les langues avec moins de ressources, telles que les langues africaines, peuvent être à égalité avec ceux des langues avec des ressources abondantes.

Nkomo et Madiba (2011) ont utilisé l'extraction semi-automatique de termes pour compiler la terminologie économique en isiXhosa et Tshivenḓa. L'étude visait à soutenir la littératie conceptuelle pour les étudiants dont l'anglais n'est pas la langue maternelle. Ils ont utilisé le logiciel WST et Multiconcord, en commençant par la fonction WordList pour générer une liste de mots de base. Après vérification par des enseignants d'économie, une liste de mots finale a été créée, et des concordances ont été générées pour identifier les significations des termes dans divers contextes. Cette approche a attiré l'attention sur la valeur des outils semi-automatiques dans les milieux éducatifs.

Khumalo (2015) s'est concentré sur l'extraction semi-automatique de termes linguistiques isiZulu dans le but de compiler des dictionnaires. En utilisant à la fois des méthodes manuelles et la fonction KeyWords du WST, Khumalo a extrait avec succès des termes typiques du domaine linguistique isiZulu. Les termes identifiés par l'outil ont ensuite été vérifiés manuellement. Khumalo (2015) a décrit un processus d'extraction de termes à partir de corpus bruts, sans mentionner d'efforts vers la lemmatisation ou l'analyse morphologique pour aider à l'extraction de termes. Notamment, son article a été publié à une époque où des analyseurs morphologiques et des lemmatiseurs pour l'isiZulu étaient déjà accessibles.

Ndhlovu (2014) a étudié les stratégies de traduction des termes de santé de l'anglais vers l'isiNdebele zimbabwéen en utilisant l'outil de concordance parallèle, ParaConc. Le corpus parallèle anglais-ndebele (ENPC) a été analysé pour identifier les termes sources et leurs traductions équivalentes en ndebele du Zimbabwe. ParaConc a généré diverses données, y compris les fréquences et les traductions potentielles, montrant le succès de l'outil. Cependant, la chercheuse n’a pas précisé si elle vérifiait manuellement les résultats produits par la machine.

Dans le cadre d'un projet de l'Université de KwaZulu Natal (UKZN), un total de 1 863 termes a été collecté puis déposé dans la banque de termes isiZulu (Khumalo 2015 : 495-499). WST (version 6), utilisant principalement la fonction KeyWords, a été appliqué pour effectuer des recherches sur des mots entiers. Le corpus national isiZulu a considérablement augmenté, et plus tard Sketch Engine a été utilisé pour créer, gérer et analyser le corpus (Khumalo 2018).

Mawonga et al. (2014 : 66-68) rendent compte du rôle du projet South African-Norwegian Higher Education Development (SANTED) dans le développement des langues africaines dans diverses institutions d'enseignement supérieur. Ce projet était axé sur la promotion du multilinguisme et le développement des langues autochtones sud-africaines et impliquait une collaboration entre des institutions telles que l'Université de Rhodes (RU), l'Université du KwaZulu-Natal (UKZN) et l'Université de technologie de Durban (DUT). UKZN et DUT ont élaboré une liste de termes et un glossaire anglais-isiZulu pour des domaines tels que l’éducation, les soins infirmiers et la psychologie. La RU a créé des ressources multilingues dans diverses disciplines. Le projet a extrait et développé manuellement 1 400 termes, qui ont été mis à la disposition des infirmières et des sages-femmes, améliorant l'utilisation de la langue dans les domaines professionnels (Engelbrecht et al. 2010 : 249-267).

Le projet Special Language Corpora for African Languages (SPeLCAL) visait à développer des ressources linguistiques pour les neuf langues africaines officielles d'Afrique du Sud, en se concentrant sur les dictionnaires techniques, les glossaires et les recherches dans des domaines tels que la terminologie et la traduction. Le projet a compilé des textes écrits provenant de domaines tels que la politique, la santé, l'éducation, le droit et la technologie. SPeLCAL a également soutenu l'enseignement des langues secondes (SLT). Le projet pilote du corpus parallèle anglais-venda a utilisé le logiciel Multiconcord pour l'extraction et l'analyse du corpus. Bien qu’il ne soit pas explicitement mentionné que les termes identifiés par le logiciel ont été vérifiés manuellement, Madiba (2004) souligne que dans ce projet pilote de corpus parallèle anglais-venda, il a été découvert que les petits corpus permettent une intervention humaine précoce (Madiba 2004: 141,146).

En résumé, la revue des travaux connexes ci-dessus révèle des approches variées pour l'extraction de termes, certaines s'appuyant uniquement sur des méthodes manuelles tandis que d'autres combinent des méthodes manuelles et des approches assistées par des outils. Aucune des études et projets mentionnés n'a fait état de l'utilisation de mots lemmatisés ou décomposés morphologiquement, suggérant que seuls des mots complets ont été analysés. Cette revue met en lumière le potentiel et les défis de l'extraction semi-automatique de termes dans les langues africaines, soulignant l'importance du jugement humain aux côtés des outils informatiques.

## 3. Ressources

Dans cette section, les ressources employées dans cette étude, à savoir les corpus écrits et WST en tant que suite intégrée de programmes utilisée pour les analyses de corpus, sont discutées.

## 3.1 Corpus

Deux types de corpus ont été collectés pour cette étude, à savoir, des corpus écrits monolingues à usage général et des corpus écrits monolingues à usage spécifique (santé). Les deux corpus ont été collectés à partir des journaux Vuk'uzenzele 2 et du référentiel du Centre sud-africain pour les ressources linguistiques numériques (SADiLaR). Les journaux Vuk'uzenzele peuvent être consultés sur le site web du Government Communications Information Systems (GCIS). Publié mensuellement, ce journal est librement accessible et sert à informer les citoyens sud-africains des initiatives et services gouvernementaux. Il traite d'une variété de sujets avec un accent particulier sur la santé, l'éducation, la sécurité et le développement rural. Les sujets sont rédigés en anglais et en toutes les autres langues africaines, y compris l'isiNdebele. SADiLaR, quant à lui, se concentre sur la recherche et le développement dans les domaines des études liées aux langues et des technologies linguistiques dans les sciences humaines et sociales, pour toutes les langues officielles d'Afrique du Sud. L'accès au dépôt est ouvert à toute personne intéressée par les technologies linguistiques. Les ressources du référentiel sont classées en deux groupes : les ressources téléchargeables et les ressources non téléchargeables. Les ressources téléchargeables englobent divers formats, tels que des enregistrements sonores en MP3, des documents en format de document portable (PDF), des fichiers texte brut (.txt) et des documents Microsoft (MS) Word. Ces formats sont présentés tels qu'ils ont été reçus par SADiLaR. Les personnes disposant de données de recherche dans les domaines des sciences humaines, des sciences sociales et des langues peuvent soumettre leurs données au dépôt SADiLaR. Par conséquent, les corpus médicaux collectés par Malele (2021), axés sur l’utilisation de corpora dans la compilation d’un glossaire anglais-isiNdebele de termes médicaux, ainsi que le glossaire créé au cours de ce projet, sont désormais accessibles sur le référentiel SADiLaR 3.

Le corpus de référence (RC) utilisé dans cette étude est un corpus de langue générale avec 147 417 mots. La taille du RC garantit qu'une grande variété de sujets est couverte, et que leur contenu est diversifié. Le corpus d'analyse, en revanche, est un corpus spécifique au domaine avec 99 052 mots. Ce corpus comprend une variété de sujets de santé, notamment la TB, le VIH, les soins de santé primaires, pour n'en citer que quelques-uns.

p06-01.png

Figure 1 : WordSmith Tools

## 3.2 Outils WordSmith

Dans cette étude, l'outil WST (version 6.0) a été utilisé. Lors de l'examen de la littérature où le même outil a été utilisé, l'objectif était d'établir, entre autres aspects, le nombre de fonctions du WST que divers chercheurs avaient utilisées. Par exemple, Nkomo et Madiba (2011) ont utilisé uniquement la fonction WordList et les concordances du WST, tandis que Khumalo (2015) a utilisé uniquement la fonction KeyWords. Taljard et De Schryver (2002) ont utilisé toutes les fonctions du WST pour extraire et analyser des corpus Sesotho sa Leboa. De même, la présente étude a utilisé toutes les fonctions de la WST pour extraire et analyser les données des corpus de santé isiNdebele.

## 4. Méthodologie

La recherche actuelle s'inspire du succès des méthodologies éprouvées employées dans les projets passés et vise à affiner et étendre ces approches éprouvées pour approfondir la recherche lexicographique dans les langues africaines. L'extraction de termes a été réalisée à l'aide d'une approche semi-automatique, combinant à la fois des méthodes manuelles et l'outil WST. Le processus consistait à utiliser l'outil pour identifier les termes, qui ont ensuite été vérifiés manuellement pour l'exactitude. Les étapes suivantes ont été suivies :

Étape 1 : Collecte de textes de santé et généraux : Comme mentionné précédemment, les textes de santé isiNdebele (monolingues, écrits et spécialisés) et les textes généraux ont été collectés à partir de deux sources, à savoir les journaux Vuk'uzenzele trouvés sur le site web du GCIS et également à partir du dépôt de SADiLaR. Tous les textes (de santé et généraux) des journaux Vuk'uzenzele étaient des PDF. À partir de la plateforme SADiLaR, seuls les textes de santé ont été collectés. Les textes de santé de SADiLaR étaient en deux formats à savoir, le format PDF et le format texte brut (.txt).

Étape 2: Conversion du texte: Tous les textes ont été recueillis électroniquement et par la suite, la conversion du texte pour les textes en PDF a eu lieu. Le processus de conversion du texte a eu lieu sous deux formes. Les textes ont d'abord été convertis en MS Word. Le but de cela était de supprimer les graphiques, les tableaux et les images avant que le processus de chargement des données sur WST ne puisse commencer. Après que les textes aient été convertis en MS Word, la deuxième étape consistait à convertir davantage le texte en format .txt.

Étape 3 : Nettoyage du format texte brut : Les textes bruts nécessitaient un nettoyage manuel, une tâche facilitée par le format .txt. Le nettoyage est important car il élimine efficacement le « bruit » linguistique qui peut provenir de variations de grammaire, de structure, de style, et d'orthographe clairement incorrecte dans l'utilisation de la langue de base.

Étape 4: Chargement des fichiers corpus sur WST: Après que les textes convertis ont été nettoyés, les fichiers corpus ont ensuite été chargés sur le WST pour une extraction automatique des termes. Comme l'illustre la Figure 1, le WST possède les fonctions suivantes : Concord, KeyWords et WordList, qui ont toutes été utilisées pour identifier et analyser les termes de santé à partir des corpus donnés.

## 5. Discussion

Pour cette étude, les outils disponibles NCHLT Lemmatiser (2018) ainsi que le NCHLT Morphological Decomposer (2018) pour l'isiNdebele, tels que décrits par Eiselen et Puttkammer (2014), ont été appliqués aux corpus pertinents. L'objectif était d'exécuter une extraction de termes basée sur les lemmes et non simplement sur les mots complets. Cependant, il a été constaté que ces deux outils NCHLT pour l'isiNdebele ne sont pas adaptés à cet usage en raison de la qualité peu fiable de la sortie, ce qui a conduit à l'utilisation de corpus bruts, non lemmatisés. Le tableau 1 et le tableau 2 représentent un extrait de l'expérience avec les outils NCHLT.

p08-01.png

Tableau 1 : Résultats de la lemmatisation avec le lemmatiseur NCHLT

Un extrait de la sortie du NCHLT Lemmatiser (2018) dans le tableau 2 indique des incohérences dans le sens que seul le mot de base, singulier udorhodere'médecin' est correctement lemmatisé, tandis que la forme plurielle abodorhodere'médecins' et d'autres formes avec des préfixes possessifs et adverbiaux ne sont pas du tout lemmatisées. De même, l’exactitude de la sortie du décomposeur morphologique NCHLT (2018) semble imparfaite, comme le démontrent les exemples du tableau 3. Alors que le mot singulier de base udorhodere 'docteur' est correctement décomposé, la forme plurielle abodorhodere 'médecins' est incorrectement décomposée, et toutes les autres formes avec des préfixes possessifs et adverbiaux restent non décomposées.

p09-01.png

Tableau 2: Résultats de la décomposition morphologique avec NCHLT Morphological Decomposer

Une lemmatisation ou une décomposition morphologique précise pour l'isiNdebele, avec son orthographe conjonctive, aurait pu influencer la fréquence des comptages de mots et réduire une grande partie du travail manuel requis pour l'identification des termes. Par exemple, le mot-clé dorhodere « médecin » apparaît avec une fréquence de 75 dans la liste des mots fréquents (voir le tableau 3). Si le lemme dorhodere avait été correctement identifié dans les autres mots listés dans les Tableaux 1 et 2 à l'aide d'un lemmatiseur ou d'un décomposeur morphologique, ce lemme aurait pu remplacer les formes non lemmatisées dans la liste de mots fréquents, augmentant ainsi de manière significative la fréquence de dorhodere à plus de 250.

## a. WordList / fonction de liste classée par fréquence

Pour commencer, il a fallu créer des listes de mots de termes de santé. L'icône texte/fichier a été choisie, suivie de l'icône 'Créer une liste de mots maintenant'. Le résultat est venu sous trois formats différents, à savoir la liste de mots classée par fréquence, l'analyse statistique et une liste de mots classée par ordre alphabétique.

La fonction WordList de fréquence a été la première fonction à être utilisée. Il convient de noter que l'outil a reçu les textes sous leur forme non lemmatisée. Toutes les fonctions du WST ont été utilisées pour cet article, car elles se complètent mutuellement. Les termes éventuellement négligés par une fonction pourraient être sélectionnés par une autre. La WordList de fréquence a été utilisée pour extraire les synonymes et les termes avec des formes variantes. Voici les termes identifiés avec des formes variantes :

ingogwana vs ingogwani « virus », udorhodere vs udorhodera « docteur », umulwani vs umulwana « germe ». Le tableau 3 montre que les termes liés à la santé sont peu nombreux comparés aux termes non liés à la santé ; par exemple, le terme classé 90 est ubulwele « maladie », avec 86 occurrences. Le terme classé 105 est lezamaphilo « de santé » avec 79 occurrences. Au rang 106 se trouve le terme tb 'tb' avec 79 occurrences. Au rang 113 se trouve le terme dorhodere'médecin' avec 75 occurrences, et au rang 114 se trouve le terme esibhedlela 'à l'hôpital' également avec 75 occurrences. Les mots les plus fréquents dans le corpus d'analyse sont des mots fonctionnels ou grammaticaux tels que njengombana « tel qu'il est », nofana « ou », kanti « tandis que », ukuze « afin que », nje « maintenant » ou « de cette manière », njalo « toujours ». Les mots fonctionnels en isiNdebele incluent des classes de mots telles que les adverbes, les conjonctions et les pronoms qui servent un but grammatical dans une phrase, mais portent généralement peu de signification lexicale. Contrairement aux mots de fonction, les mots de contenu ont une signification lexicale et représentent généralement des entités tangibles ou intangibles, des actions, des attributs ou des concepts. En isiNdebele, les mots de contenu comprennent des noms, des verbes et des adjectifs. Le tableau 3 comprend principalement des noms (tels que imithetho « règles », ihlelo « plan », abasebenzi « travailleurs », iindleko « coûts », etc.), mais aussi des verbes (auxiliaires) (par exemple, angeze « il ne peut/pourrait/peut-être pas venir »). Cela sert de preuve que les mots de fonction ou les mots grammaticaux dominent les listes de fréquences. Pour préserver les mots de contenu, les mots de fonction peuvent être exclus de la liste de mots.

Le tableau 3 représente un extrait de la liste de mots fréquents contenant des termes de santé non lemmatisés.

p10-01.png

p11-01.png

Tableau 3: Liste de mots par fréquence

## b. Fonction KeyWords

Pour établir la liste des mots-clés, les fichiers des corpus de référence (corpus général) et d’analyse (corpus de santé) ont été téléchargés sur la fonction Mots-clés des Outils WordSmith. On s'est donc appuyé sur le WST non spécifique à la langue en choisissant la fonction Mots-clés suivie de "Créer une liste de mots-clés maintenant". Une liste de mots clés a ensuite été produite. L'objectif de l'utilisation de la fonction KeyWords était d'extraire tous les candidats de termes du corpus de santé. Elle a été utilisée pour calculer les mots qui sont clés dans un texte, c'est-à-dire les mots utilisés beaucoup plus fréquemment ou beaucoup moins fréquemment dans chaque corpus. Grâce à cette fonction, les termes utilisés dans le corpus d'analyse (santé) ont été identifiés. Ici, la fréquence de chaque mot dans la liste de mots du corpus de santé a été comparée à la fréquence du même mot dans la liste de mots de référence. Le résultat était une liste de mots clés, ou des mots dont les fréquences sont plus élevées dans le corpus d'analyse que dans le RC. Tout mot qui se trouve être le plus remarquable dans sa fréquence dans le texte est alors considéré comme 'clé'. Les mots clés sont présentés par ordre de pertinence décroissante, en commençant par le mot le plus saillant. La fonction KeyWords a fourni la liste de candidats de termes comme illustré dans le Tableau 4.

p12-01.png

p13-01.png

Tableau 4 : Les 30 premiers mots de la liste de mots clés qui en résulte

L'accent est mis sur les termes de santé qui apparaissent dans cette première liste de 30. Classé numéro 2 se trouve le mot dorh 'doc' qui est une abréviation de udorhodere 'doctor'. Sa fréquence est de 192 dans le corpus de santé, et elle est de zéro (0,00) dans le RC. Les mots qui sont clés sont 350.27. Classé numéro 6 se trouve le mot HIV avec une fréquence de 154 dans le corpus de santé, et une fréquence de 13.00 dans le RC. Sa keyness est de 202.92. Classé numéro 19 se trouve le mot lezamaphilo 'de santé' avec une fréquence de 79 dans le corpus de santé, et une fréquence de 1 dans le RC. Sa keyness est de 134.34. Classé numéro 24 se trouve le mot ubulwelwe 'maladie' avec une fréquence de 86 dans le corpus de santé et une fréquence de 5 dans le RC. C'est 123.24 en keyness. Classé numéro 25 se trouve le mot weengazi 'du sang', avec 83 fréquences dans le corpus de santé et une fréquence de 4 dans le RC. C'est 123.02 en keyness.

Lorsque l'on considère les mots clés du Tableau 4, il est évident que la plupart des termes de santé, issus du corpus de cette étude, ont des fréquences nulles dans le RC. C'est évident dans le cas de dorh 'dr', sista 'sister', TB 'TB', dorhodere 'doctor', iingazi 'blood', wesibhedlela 'de l'hôpital'. Il est important de noter que la fonction KeyWords n'a réussi à identifier que 138 termes de santé. Le principal défi ici est les multi-mots, c'est-à-dire des chaînes de mots (deux mots ou plus) qui sont considérés comme une seule unité lexicale. La fonction KeyWords n'identifie ni n'extrait les multi-mots. Un multi-mot tel que ikankere yomlomo wesibeletho 'cancer du col de l'utérus' apparaît comme trois mots séparés, avec des rangs et des fréquences différents. Par conséquent, seul le mot ikankere dérivé de l'afrikaans «kanker» apparaîtra comme le terme de santé. Le mot umlomo sera simplement traduit par 'bouche' et wesibeletho sera traduit par 'de l'utérus'. Cela signifie que les deux mots (umlomo et wesibeletho) seront rendus comme des termes non liés à la santé. Suite à l'identification par la fonction KeyWords de seulement 138 termes, nous avons revu manuellement la liste de mots des termes de santé et recueilli 582 termes de santé au total. Cela indique que la fonction KeyWords a négligé de nombreux termes. La Figure 2 démontre clairement les défis associés à l'identification des termes multi-mots.

p14-01.png

Figure 2 : Fonction KeyWords résultante sur les multi-mots

La figure 2 reflète la première version des termes candidats trouvés semi-automatiquement. Selon cette figure, les multi-mots ne sont pas identifiés et extraits par la fonction KeyWords. En raison du fait que la fonction KeyWords ne peut pas trier les variantes de la liste des candidats de termes, elle ne peut pas non plus identifier les candidats de termes multi-mots, les termes résultant de la fonction KeyWords ont dû être validés manuellement. Les chercheurs ont donc dû trier manuellement certains termes et également identifier manuellement les multi-mots. Par exemple, le terme numéro 37, sikhandeli se traduit vaguement par «préventeur». Le mot complet ou entier pourrait être sikhandeli-magciwana qui se traduit approximativement par 'préventeur de germes', avec 'antibiotique' comme terme de santé correct, ou isikhandeli kuvuvuka approximativement traduit par 'préventeur de gonflement', avec 'anti-inflammatoire' étant le terme de santé correct. Le terme numéro 44 est également un multi-mot dont le multi-mot complet est en fait sibulala magciwana vaguement traduit par «le tueur de germes». Le terme correct en matière de santé est «antibiotique». La figure 2 confirme que la fonction KeyWords a effectivement du mal à identifier les termes multi-mots. Suite à cela, nous discutons de la fonction Concord.

## c. Fonction Concord

Pour faire une concordance, nous avons commencé par choisir un fichier texte. Après avoir choisi un fichier texte, les mots de recherche ont été saisis. La figure 3 montre la concordance pour le mot de recherche ubulwele 'maladie'.

p15-01.png

Figure 3 : Concord sur le mot de recherche ubulwele « maladie »

La figure 3 illustre clairement la fonction accord, et le rôle qu'elle a joué dans la dérivation de plus de termes. Voir les lignes suivantes:

p15-02.png

Grâce à la fonction Concord, l'identification des termes est rationalisée, ce qui conduit à la découverte automatique de plus de termes. Par exemple, la recherche du mot ubulwele 'maladie' a permis de trouver divers types de maladies. En ligne 1 ubulwele betjhukela 'diabète sucré', ligne 6, ubulwele be-monkey pox 'variole du singe', ligne 7 ubulwele bentumbantonga 'SIDA', ligne 16, ubulwele bomfutho ophezulu 'hypertension artérielle'. Tous ces types de maladies ont été identifiés grâce à l'utilisation de la recherche Concord.

L'utilisation de la fonction Concord a contribué à une meilleure compréhension de l'utilisation des termes dans le contexte. Il a aidé les chercheurs à examiner les mots dans leur contexte textuel, facilitant l'identification de modèles de similitude ou de contraste dans les mots entourant le terme recherché. Par exemple, le terme de recherche ubulwele 'maladie' est fréquemment suivi du type de maladie, comme observé. De plus, il semble y avoir un schéma cohérent de mots précédant le terme recherché. Dans ce cas, ubulwele 'maladie' est précédé de bahlolelwe 'ils ont été testés pour' à la ligne 2 ebanga 'qui cause' à la ligne 7. Cela suggère une association entre le terme 'maladie' et des termes tels que 'tests', 'causes', et ainsi de suite.

Sur la base des exemples donnés, le terme recherché et son co-texte sont disposés de manière à ce que l'environnement textuel puisse être évalué et que les modèles entourant le terme recherché puissent être identifiés visuellement. De plus, l'exploration des concordances permet aux utilisateurs d'observer les occurrences du corpus, de comprendre comment le sens est construit dans les textes, d'observer les co-occurrences de mots et de reconnaître comment elles forment des modèles significatifs, sans imposer de notions prédéterminées sur ces unités. Comme le montre la Figure 3 ci-dessus, l'analyse de concordance conduit à la découverte de termes supplémentaires, simplifiant le processus d'identification manuelle. Elle aide également à étudier les collocatifs, c'est-à-dire les mots qui ont tendance à apparaître avec le mot clé. Bowker et Pearson (2002: 124) affirment que les collocatifs sont des mots qui se produisent typiquement à proximité de votre motif de recherche. Les collocatifs jouent un rôle important en linguistique de corpus ; ils facilitent la compréhension de l'utilisation des mots par le chercheur ou l'apprenant. Les collocatifs aident en outre à la compréhension de la manière dont deux mots se combinent de manière significative. Certaines concordances offrent une fonctionnalité supplémentaire qui classe fréquemment les mots apparaissant à proximité du motif de recherche.

Un autre aspect significatif de la fonction Concord est sa capacité à identifier les expressions multi-mots, une fonctionnalité absente des fonctions Frequency WordList et KeyWords. Par conséquent, la fonction Concord a produit les résultats les plus efficaces en termes d'identification des expressions à mot unique et multi-mots. Cela est évident dans les lignes suivantes :

Line 1: ubulwele betjhukela/ubulwele beswigiri 'diabetes' (loosely translated as 'disease of sugar')

Line 6: ubulwele be-monkey pox 'monkey pox' (loosely translated as 'disease of monkey pox')

Line 23: ubulwele besifuba 'TB' (loosely translated as 'disease of the chest')

La liste de fréquence WordList et la fonction KeyWords n'identifieraient que ubulwele « maladie », monkey-pox « variole du singe », betjhukela « de sucre » et besifuba « de la poitrine ».

Dans cette section, l'identification, l'extraction et l'analyse des termes sont discutées en utilisant le WST parallèlement aux méthodes manuelles. Toutes les fonctions du WST sont pleinement utilisées avec la vérification manuelle des résultats. Parmi ces fonctions, la fonction Concord se distingue par l'extraction de plus de termes, y compris des expressions multi-mots non capturées par les fonctions WordList et KeyWords.

## Conclusion

L'extraction semi-automatique de termes dans les langues africaines donne des résultats précieux, en particulier pour remédier à la carence de terminologie spécialisée en isiNdebele. Les termes extraits de corpus spécialisés ou de corpus de langage à usage spécifique (LSP) servent de base essentielle pour la compilation de dictionnaires de domaines thématiques en fournissant des termes précis et contextuellement pertinents. Cette étude a démontré l'utilité de l'extraction semi-automatique de termes pour contribuer à cette base. Tout en utilisant des logiciels tels que WST dans le traitement des corpus bruts pour extraire et identifier les termes monomots et multimots, la majeure partie des termes nécessitait une identification manuelle. Toutefois, l'identification manuelle n'annule pas la nature de l'approche fondée sur le corpus. L'extraction de termes pilotée par corpus s'avère cruciale pour atténuer les pénuries de terminologie, même dans les langues peu dotées en ressources comme l'isiNdebele.

L'utilisation de WST pour extraire et analyser des données à partir des corpus disponibles souligne son potentiel d'applicabilité dans divers domaines d'étude tels que le droit, l'économie et la religion. Il ressort de cette étude que l'utilisation de toutes les fonctions de WST est cruciale car ces fonctions se complètent mutuellement. Les termes négligés par une fonction peuvent être capturés par une autre. La fonction Concord, particulièrement apte à identifier les termes multi-mots, s'avère la plus fructueuse par rapport aux fonctions Frequency WordList et KeyWords.

Les termes de santé identifiés dans cette étude sont destinés à la communication avec les profanes plutôt qu'entre experts du domaine de la santé. Par conséquent, compte tenu de la rareté des ressources dans le domaine des dictionnaires en isiNdebele, en particulier le manque de dictionnaires à objectifs spécifiques, cette gamme de termes de santé représente des candidats typiques pour l'incorporation dans un dictionnaire général. La terminologie est vitale en lexicographie, assurant une interprétation fiable à travers les entrées du dictionnaire. De plus, à mesure que la langue et la société évoluent, la terminologie reflète ces changements, influençant l'incorporation potentielle de nouveaux mots. Par conséquent, une considération minutieuse de la terminologie est cruciale pour maintenir des œuvres lexicographiques pertinentes et utiles.

Les résultats de cette recherche sont importants pour les traducteurs en isiNdebele, les étudiants en lexicographie, les éducateurs et les linguistes, offrant un aperçu du rôle de la technologie dans le développement des ressources terminologiques. De plus, elle contribue à la standardisation des termes de santé utilisés de manière incohérente pour la communication dans les institutions de santé.

Actuellement, en raison de la rareté des corpus isiNdebele contenant des termes liés à la santé, un plus large éventail de termes généraux de santé a dû être compilé. Les recherches futures devront se concentrer sur l'utilisation de corpus plus importants pour recueillir la terminologie dans des domaines spécialisés supplémentaires de la santé.

## Remerciements

Les idées partagées par Gertrud Faass pendant la co-supervision de la recherche doctorale originale, l'aide fournie par Marissa Griesel avec les outils NCHLT Lemmatiser et Morphological Decomposer, et les commentaires constructifs de deux évaluateurs anonymes sont reconnus avec gratitude.

## Notes de fin

2. https://www.vukuzenzele.gov.za

3. https://repo.sadilar.org/handle/20.500.12185/272

4. Bien que le premier mot ayant la fréquence la plus élevée dans le tableau 4 soit un terme non lié à la santé, à savoir umrhatjhi « un DJ radio », il sera ignoré aux fins de la présente étude parce que les corpus pertinents proviennent d'entretiens radiophoniques transcrits qui incluent tous fréquemment ce terme. Ce mot a une fréquence de 281,00 dans le corpus de santé, et aucune fréquence dans le RC.

## Notes

1 Le ndebele du Sud doit être différencié du ndebele du Nord (ISO 639-3: nde), parlé au Zimbabwe (cf. https://iso639-3.sil.org/)

## Références

Bowker, L. and J. Pearson. 2002. Working with Specialized Language: A Practical Guide to Using Corpora. London: Routledge.

Eiselen, R. and M. Puttkammer. 2014. Developing Text Resources for Ten South African Languages.

Calzolari, N. et al. (Eds.). 2014. Proceedings of the 9th International Conference on Language Resources and Evaluation (LREC '14), Reykjavik, Iceland, May 26–31, 2014: 3698-3703. Reykjavik, Iceland: European Language Resources Association (ELRA).

Engelbrecht, C., N.C. Shangase, S.J. Majeke, S.Z. Mthembu and Z.M. Zondi. 2010. IsiZulu Terminology Development in Nursing and Midwifery. Alternation 17(1): 249-272.

Finlayson, R. and M. Madiba. 2002. The Intellectualisation of the Indigenous Languages of South Africa: Challenges and Prospects. Current Issues in Language Planning 3(1): 40-61.

Gouws, R.H. and D.J. Prinsloo. 2005. Principles and Practice of South African Lexicography. Stellenbosch: SUN PReSS.

Jiyane, D.M. 1994. Aspects of isiNdebele Grammar. Unpublished M.A. Dissertation. Pretoria: University of Pretoria.

Khumalo, L. 2015. Semi-automatic Term Extraction for an isiZulu Linguistic Terms Dictionary. Lexikos 25: 495-506.

Khumalo, L. 2018. Towards an isiZulu National Corpus.

Du Plessis, A.H. and S.E. Bosch (Eds.). 2018. African Association for Lexicography, 23rd International Conference, June 27–29, 2018, University of the Western Cape, Cape Town, South Africa: Abstracts and Programme: 26-29. Cape Town: AFRILEX.

Madiba, M. 2004. Parallel Corpora as Tools for Developing the Indigenous Languages of South Africa with Special Reference to Venda. Language Matters 35(1): 133-147.

Malele, N.J. 2021. The Use of Corpora in the Compilation of a Specialised English–isiNdebele Glossary of Medical Terms. Unpublished D.Litt. et Phil. Thesis. Pretoria: University of South Africa.

Mawonga, S., P. Maseko and D. Nkomo. 2014. The Centrality of Translation in the Development of African Languages for Use in South African Higher Education Institutions: A Case Study of a Political Science English–isiXhosa Glossary in a South African University. Alternation Special Edition 13: 55-79.

NCHLT isiNdebele Lemmatiser. 2018. https://repo.sadilar.org/handle/20.500.12185/303 [15 April 2024].

NCHLT isiNdebele Morphological Decomposer. 2018. https://repo.sadilar.org/handle/20.500.12185/304 [15 April 2024].

Ndhlovu, K. 2014. Term-creation Strategies Used by Ndebele Translators in Zimbabwe in the Health Sector: A Corpus-based Approach. Stellenbosch Papers in Linguistics Plus 43: 327-344.

Nkomo, D. and M. Madiba. 2011. The Compilation of Multilingual Concept Literacy Glossaries at the University of Cape Town: A Lexicographical Function Theoretical Approach. Lexikos 21: 144-168.

Prinsloo, D.J. 2015. Corpus-based Lexicography for Lesser-resourced Languages — Maximizing the Limited Corpus. Lexikos 25: 285-300.

SADiLaR. 2024. South African Centre for Digital Language Resources. https://repo.sadilar.org/handle/20.500.12185/272/ [25 March 2024].

Scott, M. 2010. WordSmith Tools (Version 5.0). [Computer software]. Liverpool: Lexical Analysis Software.

Taljard, E. and S.E. Bosch. 2006. A Comparison of Approaches to Word Class Tagging: Disjunctively vs. Conjunctively Written Bantu Languages. Nordic Journal of African Studies 15(4): 428-442.

Taljard, E. and G.-M. de Schryver. 2002. Semi-automatic Term Extraction for the African Languages, with Special Reference to Northern Sotho. Lexikos 12: 44-74.

Vuk'uzenzele newspaper English–isiNdebele. Government Communication & Information System (GCIS). https://www.vukuzenzele.gov.za [25 March 2024].
