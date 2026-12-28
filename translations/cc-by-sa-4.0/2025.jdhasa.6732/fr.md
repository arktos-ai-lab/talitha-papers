> Machine translation (fr) of "Multilingual vibes: Visualising linguistic resources and emoji in Southern African online discourse" by Zelalem Shibeshi, Marion Walton, Johannes Sibeko, Vusi Maxwell Mthembu, Henri-Count Evans, Nkazimlo Ngcungca, Alette Schoon, https://upjournals.up.ac.za/index.php/dhasa/article/view/6732, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Vibrations multilingues: Visualisation des ressources linguistiques et des emoji dans le discours en ligne d'Afrique australe

Zelalem Shibeshi, Marion Walton, Johannes Sibeko, Vusi Maxwell Mthembu, Henri-Count Evans, Nkazimlo Ngcungca, Alette Schoon

**Affiliations**  
Zelalem Shibeshi  
Marion Walton  
Johannes Sibeko  
Rhodes University  
University of Cape Town  
Nelson Mandela University  
Vusi Maxwell Mthembu  
Henri-Count Evans  
Nkazimlo Ngcungca  
University of Eswatini  
University of Eswatini  
University of the Western Cape  
Alette Schoon  
Rhodes University

## Résumé

Cet article présente Vibes, une interface prototype pour visualiser le discours en ligne multilingue en Afrique australe. Nous avons développé le prototype lors d'un hackathon de trois jours avec une équipe multidisciplinaire. L'interface combine des outils informatiques, des méthodes de codage manuel et de visualisation pour travailler avec des données que les outils NLP standard ne peuvent pas traiter en raison de leur conception monolingue. Nous avons testé Vibes sur deux ensembles de données YouTube : les commentaires en anglais/isiXhosa de la chaîne @cmtvsa et les commentaires sur des vidéos discutant d'une controverse sur une publicité pour un produit capillaire. À travers ce travail, nous avons rencontré des défis pratiques, notamment des échecs d'identification de la langue, de l'alternance codique au sein de publications uniques, des orthographes non standard et une communication multimodale par le biais d'emojis. Les défis nous ont amenés à proposer une interface de codage collaboratif qui rende compte des pratiques de translangue. Le processus de développement du hackathon a souligné la nécessité d'outils sensibles au contexte pour étudier la diversité linguistique dans le Sud global.

## 1 Introduction

Vibes est une interface prototype précoce pour visualiser le discours informel dans le discours en ligne multilingue d'Afrique australe, où les emojis et l'alternance codique (ou plus précisément, le translanguaging) sont essentiels à l'interaction linguistique. Le prototype a été conçu par une équipe multidisciplinaire et multilingue de chercheurs d’Afrique australe au cours d’un hackathon de trois jours, au cours duquel des visualisations et une interface prototype ont été développées dans le but d’évaluer les outils courants de traitement du langage naturel (NLP) et d’utiliser la visualisation pour mettre en avant et comprendre les pratiques multilingues dans ces contextes.

Les visualisations ont été développées en utilisant des bibliothèques NLP gratuites et un codage manuel si nécessaire.

Nous présentons aux chercheurs les théories du multilinguisme nécessaires pour comprendre le défi du TAL dans le contexte des données linguistiques et multimodales dans les discours en ligne d'Afrique australe.

## 1.1 Contexte

## 1.1.1 Multilinguisme en Afrique australe

L'Afrique pourrait abriter plus de 2000 langues (Gerhardt, 2020, p. 126). Dans les sociétés précoloniales d'Afrique australe, les langues entraient en contact et s'influençaient mutuellement (Eriksen et Oppelt, 2025, p.1767). D'autres formes d'interconnexion, y compris les langues de contact (Sommer, 2020, p.890), sont apparues au cours de l'histoire de la région marquée par la guerre, l'esclavage, le colonialisme, l'apartheid et la migration. Sous le colonialisme et l'apartheid, les langues africaines locales étaient officiellement marginalisées (Alexander, 1989), l'anglais conservant sa domination à l'ère actuelle (Mesthrie, 2006). Néanmoins, de nombreuses personnes dans cette région sont multilingues, utilisant les langues bantoues ainsi que l'afrikaans, l'anglais et d'autres, passant fluidement de l'une à l'autre pour la communication, l'expression créative et l'identité, le jeu stylistique ou linguistique (Williams, 2016; Dowling et al., 2019; Hurst, 2020).

De tels modèles d’utilisation multilingue et fluide du langage illustrent pourquoi les linguistes ont contesté l’étiquetage séparé de langues distinctes, faisant valoir que la langue devrait être comprise comme un continuum plutôt que comme des frontières discrètes (Makoni, 2003). Translanguaging est un concept qui saisit cette perspective, se référant au « déploiement du répertoire linguistique complet d'un locuteur sans tenir compte de l'adhésion vigilante aux frontières socialement et politiquement définies des langues nommées (et généralement nationales et étatiques) » (Otheguy et al., 2015).

Au cours des dernières années, cette conceptualisation a été étendue pour reconnaître que de tels répertoires ne sont pas limités aux caractéristiques linguistiques seules mais englobent également d'autres modes sémiotiques et sensoriels de communication. Ainsi, le translanguaging dépasse l'expression linguistique pour inclure l'utilisation coordonnée d'images, de sons, de gestes, d'indices visuels et d'objets matériels dans la production de sens (Canagarajah, 2013; García et Otheguy, 2019). Dans cet article, nous étendons encore cette perspective pour inclure les ressources sémiotiques numériques, telles que les emoji, qui fonctionnent aux côtés du langage écrit et parlé et agissent parfois seuls pour exprimer des émotions.

Les chercheurs ont souligné l'importance du multilinguisme et du translanguaging pour comprendre l'interaction en ligne parmi les publics sud-africains. Par exemple, Smit et Bosch (2020) ont observé comment les téléspectateurs noirs de la classe moyenne des programmes de télévision sud-africains utilisaient Twitter (maintenant X) pour tweeter en direct pendant les diffusions, interagissant les uns avec les autres et avec les producteurs des émissions. De telles pratiques démontrent à quel point le multilinguisme est profondément ancré dans la communication quotidienne, en particulier dans les environnements en ligne où les gens puisent dans leur répertoire linguistique complet pour participer au discours public.

Evans et Chetty (2023) ont exploré un corpus multilingue de tweets sur les coupures de courant en Afrique du Sud, révélant des différences subtiles dans l'utilisation des emojis lorsque les tweets étaient catégorisés selon la langue (anglais, afrikaans et isiXhosa).

Comprendre la dynamique de ces pratiques multilingues et translinguistiques est un aspect crucial de la décolonisation des méthodes numériques pour la recherche en communication en Afrique australe (Bosch, 2022). Cependant, de nombreux outils et flux de travail actuellement disponibles pour étudier le discours en ligne sont construits sur des hypothèses monolingues. Ces hypothèses rendent difficile l'analyse des pratiques multilingues des publics en ligne en Afrique australe et, en effet, dans de nombreuses autres parties du Sud global.

Les biais monolingues, compris comme le point de vue selon lequel les personnes qui ne parlent qu'une seule langue (monolingues) sont considérées comme la norme, tandis que les bilingues et les multilingues sont traités comme des exceptions, ont historiquement encadré le multilinguisme comme problématique (Barratt, 2018; Liyanage et Canagarajah, 2023), préférant modéliser les idées de « langage » sur un texte écrit monolingue (Stroud, 2020). Ces biais découlent de processus historiques qui ont privilégié certaines pratiques linguistiques et certaines variétés de langue standard comme étant normatives (Flores et Rosa, 2015; Makoni et Pennycook, 2005; Mignolo, 2012; Milroy, 2001). Par conséquent, les outils informatiques d'analyse de texte, largement développés dans les contextes du Nord, héritent de ces orientations monolingues, tandis que les dictionnaires disponibles reflètent des corpus écrits de genres élitistes tels que les médias d'information et les variantes monolingues standard.

Ces défis soulignent l'urgence de développer des outils et des ressources informatiques informés localement. Le développement de technologies de TAL telles que des corpus, des analyseurs lexicaux et des détecteurs de langues pour les langues autochtones sud-africaines reste un défi en raison du manque de ressources adéquates pour la plupart de ces langues (Obrocka et al., 2019). En conséquence, les systèmes de traduction automatique existants et les applications connexes continuent de mal fonctionner (Mlambo et al., 2025).

Les chercheurs travaillant avec l'analyse linguistique et la modélisation computationnelle de ces langues peu dotées font face à de nombreux défis, car le discours en ligne comprend des caractéristiques courantes dans le translanguaging (alternance codique, contractions, orthographe non standard et syntaxe idiosyncratique ou non standard), et ces caractéristiques réduisent le succès des techniques existantes de TAL et nécessitent une identification de la langue au niveau du token (Obrocka et al., 2019).

Cet article contribue à ce discours en présentant Vibes, un prototype d’interface permettant d’analyser et de visualiser des données de réseaux sociaux multilingues et à code commuté. Ce projet a été développé par des experts multidisciplinaires grâce à une collaboration lors d'un hackathon. Il rassemble des chercheurs en linguistique informatique, en humanités numériques et en sciences sociales pour créer des outils qui explorent la communication en ligne multilingue en Afrique australe.

## 1.2 Objectifs de l'article

Cet article vise à relever les défis posés par les données graphocentriques que les outils standard de TAL ont du mal à traiter en raison de leur conception monolingue. Ce faisant, il introduit Vibes, une interface prototype développée pour analyser et visualiser les données des médias sociaux non-graphocentriques, multilingues et à code commuté.

## 2 Travaux connexes

Ngcungca et Sibeko (2024) rapportent l'utilisation de l'outil d'analyse de sentiments à base de règles et du lexique VADER en Python (Hutto et Gilbert, 2014), avec un certain succès sur un corpus multilingue. Malheureusement, ils ne fournissent pas de preuves pour le mappage des sentiments de mots non anglais, ce qui serait intéressant pour cet article. Ils soulignent qu'un manque de conscience contextuelle, qui est un défaut courant de tels outils, peut être exacerbé dans les textes multilingues, comme en témoignent des cas de sarcasme non détectés dans leur étude.

Traditionnellement, le pré-traitement NLP "nettoie" les emojis de l'ensemble de données, mais ceux-ci sont souvent cruciaux pour la signification contextuelle et affective du texte. Les emojis, comme d'autres ressources communicatives multimodales et paralinguistiques, sont fréquemment interprétés différemment selon les groupes d'âge et les cultures, tandis que leur interprétation et leurs schémas d'utilisation peuvent varier (Yurieff, 2021; Docrat et Kaschula, 2024; Evans, 2017), rendant les emojis essentiels à l'étude du translanguaging.

Coats (2018) souligne que les emojis peuvent être utilisés pour aborder la question du sentiment dans les discours en ligne, bien que les outils disponibles n'aient pas suivi l'expansion du répertoire des caractères et séquences d'emojis contemporains.

Ainsi, l'analyse de texte multilingue et l'analyse des emojis doivent toutes deux être prises en compte dans un outil de visualisation pour les chercheurs intéressés par le translanguaging.

## 3 Méthodologie

## 3.1 Approche et données

Nous avons testé les outils de TAL disponibles sur deux ensembles différents de données de commentaires de vidéos YouTube étudiées par Ngcungca et Sibeko (2024) et Walton (2024). Ces ensembles de données sont accessibles à (Shibeshi, 2025).

Le jeu de données Ngcungca et Sibeko (2024) est un corpus mixte anglais/isiXhosa de 95237 commentaires postés sur des vidéos YouTube sur la chaîne @cmtvsa. Un second corpus multilingue (Walton, 2024) a été compilé après avoir interrogé YouTube Data Tools (Rieder, 2015) et collecté 3419 commentaires à partir d'un échantillon de vidéos YouTube qui correspondaient à une requête sur une controverse sud-africaine concernant le racisme dans les publicités en ligne. La publicité promouvait des produits capillaires Unilever et a été publiée par le détaillant sud-africain, Clicks. Le corpus qui en résulte comprend des commentaires sur des reportages de vidéos d'actualités et sur des vlogs de YouTubers couvrant la controverse.

## 3.2 Outils

Nous avons utilisé des expressions régulières pour détecter les emojis sur plusieurs plages Unicode et NLTK pour la tokenisation et la gestion des mots d'arrêt en anglais (il n'existe pas de liste de mots d'arrêt standard pour isiXhosa). Nous avons expérimenté avec les paquets Python langid, langdetect et polyglot pour la détection automatique des langues, mais ils se sont avérés peu fiables pour nos données, comme indiqué ci-dessous. Google Translate offre de fortes performances pour les langues majeures, mais il nécessite un compte cloud payant, nous l'avons donc exclu pour garder notre approche ouverte et reproductible.

Nous avons utilisé Figma pour concevoir l'interface Vibes. Le New Momentum Analysis Toolkit pour R, ainsi que Flourish, 4CAT (Peeters et Hagen, 2022), Matplotlib et WordCloud, ont été utilisés pour visualiser les associations mot–émoji et les fréquences. Le code d'analyse et la maquette de l'interface sont accessibles au public dans un dépôt GitHub (Shibeshi, 2025).

## 3.3 Analyse des données

## 3.3.1 Défis liés à la détection linguistique

Les outils de traitement du langage naturel (Langdetect, Textblob et LangId) (Lui, 202) n'ont pas pu identifier les langues dans le jeu de données anglais-isiXhosa. Par exemple, l'outil LangId a incorrectement identifié isiXhosa comme Swahili dans certains cas.

Polyglot (Al-Rfou et al., 2013) a réussi à détecter l'isiXhosa dans une séquence de texte plus longue de ce jeu de données, mais n'a pas réussi à classer les lignes individuelles (ou les séquences de texte plus courtes). Comme avec LangId, certaines phrases ont été étiquetées comme isiZulu et d'autres comme Kiswahili. Dans le jeu de données Clicks, les lignes ont été étiquetées comme isiZulu avec des niveaux de confiance élevés lorsqu'elles incluaient également l'anglais, l'afrikaans et le sesotho, comme dans l'exemple suivant :

(1) Anywae Anyway ngiyaxolisa désolé siswam ma sœur vah entends ... ... moenie ne te bats pas avec moi me veg ne te mets pas en colère nie pas ka avec kopo s'il te plaît ungaqumbi ne sois pas en colère uqalekise ne maudis pas « De toute façon, je suis désolé ma sœur, d'accord... s'il te plaît, ne te bats pas avec moi, ne sois pas en colère et ne maudis pas. »

Dans d'autres cas, des lignes du jeu de données @cmtvsa ont été étiquetées comme étant en anglais, avec des niveaux de confiance élevés, même lorsqu'elles incluaient du translanguaging, comme dans l'exemple ci-dessous :

(2) Ke Is sfebe harlot dis this girl girl Joh wow n and has has no no shame shame 'Wow! Cette fille a des mœurs légères et elle n'a aucune honte.

Les détails exacts de la manière et de l'endroit où des ressources linguistiques spécifiques sont utilisées sont cruciaux pour l'étude du multilinguisme. Malheureusement, les niveaux de confiance et les étiquettes de langue unique ne sont pas analytiquement assez précis pour caractériser l'utilisation délibérée, expressive et politique de plus d'une langue.

En conséquence, notre méthodologie a été remise en question d’au moins trois façons importantes. Premièrement, les outils traditionnels de TAL sont conçus pour des textes monolingues 'propres' et l'alternance codique ou le mélange intra-mot brise la tokenisation, l'analyse syntaxique et l'étiquetage. En réalité, nos données incluaient plusieurs langues mélangées au sein d'un seul message, voire d'un seul mot (par exemple, "ge-worry"), et ne pouvaient donc pas être analysées correctement. Les outils de détection linguistique sont restés un défi, soulignant les limites des outils existants pour étudier les textes multilingues des médias sociaux africains.

Deuxièmement, les termes tabous locaux (jurons, insultes et discours de haine) n'ont pas été signalés du tout par les bibliothèques standard (hatebase.org, 2025).

Troisièmement, les émoticônes et les émojis, qui sont cruciaux pour transmettre des nuances émotionnelles et culturelles, sont souvent traités comme du bruit par les systèmes de TAL.

En fin de compte, notre analyse a rencontré plusieurs défis techniques clés:

1. Le soutien pour identifier les langues autochtones dans les bibliothèques disponibles était peu fiable et limité.

2. L'ambiguïté des catégories linguistiques dans les sociétés multilingues a été encore soulignée par le chevauchement entre les langues étroitement apparentées, l'alternance codique au sein de courtes phrases, et les orthographes non standard.

3. Les alternances codiques autres qu'en anglais dans le discours informel n'ont pas été identifiées.

4. L'identification de différents emojis UNICODE et émoticônes basés sur l'ASCII nécessite une planification minutieuse.

5. Les emojis directement adjacents aux mots étaient comptés ensemble comme un seul token.

6. La tokenisation du texte informel au niveau de la phrase est compliquée par une ponctuation et des limites de phrase inconsistantes.

Nous avons ainsi confirmé la persistance du problème de biais monolingue dans les outils standards de TAL.

Les contraintes de temps du hackathon nous ont encouragés à utiliser un dictionnaire de mots anglais (cracklib-english) pour identifier les tokens non anglais.

Les jetons non anglais ont ensuite été identifiés comme des emoji, des entités nommées ou des noms d'utilisateur. Enfin, en utilisant les connaissances multilingues de toute l'équipe, les segments de discours restants ont été codés manuellement avec des balises différenciant l'anglais informel, les autres langues sud-africaines, et les usages tabous de la langue (jurons ou parole potentiellement haineuse et offensante). La figure 1 est l'une des visualisations produites à partir de cet exercice de codage manuel. Dans ce graphique, les catégories linguistiques artificielles simplifient néanmoins la variété finement granulaire des ressources linguistiques dans le discours en ligne.

Le processus de codage a renforcé notre conscience de la politique de maintien et d'estompage des frontières entre les langues dans des contextes où les notions de "pureté" linguistique sont utilisées pour maintenir des hiérarchies raciales (Haupt, 2017). Les commentateurs ont mélangé et juxtaposé des ressources linguistiques tout en s'adressant à des publics en ligne dotés de répertoires multilingues et multimodaux complexes.

## 3.4 Interface adaptable pour le codage collaboratif

Compte tenu de la disponibilité limitée des ressources existantes et de l’éventail d’expertise linguistique nécessaire pour interagir avec ces corpus de commentaires des médias sociaux, nous avons convenu qu’il était prioritaire de concevoir une interface collaborative adaptable (également disponible dans le référentiel du projet (Shibeshi, 2025)). Ce prototype permettrait un étiquetage manuel par équipe des tokens qui ne pouvaient pas être identifiés automatiquement, et pourrait également être utilisé pour examiner les tokens lexicalement ambigus ou mal identifiés.

L'identification des répertoires linguistiques présents même dans les petits extraits de données (cf. Figure 1) a nécessité l'apport de tous les membres de l'équipe.

Les approches automatisées pour identifier les mots tabous, les termes offensants et les discours de haine n'ont pas non plus été couronnées de succès. Néanmoins, nous avons constaté que des stratégies multilingues étaient utilisées pour échapper à la modération des discours de haine raciste et du langage misogyne. Ces utilisations du langage tabou ont également été étiquetées manuellement, en s’appuyant sur les connaissances culturelles et en suscitant des discussions sur le contexte. Le développement de dictionnaires localisés et multilingues de termes offensants et de discours de haine utilisant cette interface pourrait aider à identifier les pratiques en ligne conçues pour échapper aux outils anglais de modération du contenu (Leppänen et Sultana, 2023).

En intégrant l'échelle de certaines techniques de TAL, l'interface proposée permettrait également une lecture approfondie et l'interprétation contextuelle nécessaires à l'analyse de contenu et à l'analyse du discours (Baker et al., 2008).

Dans l'ensemble, la conception ne devrait pas supposer que les ressources lexicales appartenaient à des catégories préétablies distinctes mais devrait permettre aux chercheurs d'aborder l'identification de la langue de manière flexible. Nous espérons que les dictionnaires créés de cette manière pourraient être utilisés pour entraîner des modèles d'apprentissage automatique plus nuancés de texte multilingue à l'avenir.

p05-01.png

Figure 1 : Caractéristiques du translanguaging dans 9 lignes de commentaires annotés manuellement (jeu de données @cmtvsa)

## 3.5 Visualisation des emojis

Le texte a été tokenisé avec Natural Language Toolkit (NLTK) et des expressions régulières pour rechercher les différents éléments que nous voulions analyser. Notez que les emojis se trouvent dans différentes plages d'Unicode; par conséquent, le script devait utiliser ces plages pour identifier tous ces emojis.

Plusieurs bibliothèques existent en Python et en R pour identifier et visualiser les emojis. Aucune n'était entièrement satisfaisante car elles fournissaient toutes des visualisations monomodales (voir Figures 3–2 en Annexe A). Néanmoins, elles révèlent des différences affectives, par exemple, le conflit et le racisme dans la chaîne SABC (Figures 4, 5) par rapport à un espace de solidarité et de soutien cultivé par un YouTuber discutant de la même controverse (Figures 6, 2). Nous voulions des visualisations pour montrer les emojis dans ces contextes affectifs de translanguaging. Ainsi, notre interface proposée incluait des visualisations en nuage d'emojis comme une interface pour explorer la signification des emojis non seulement à travers les fréquences, mais aussi à travers les collocations transmodales, la distribution, les concordances, et la position dans les réseaux de co-mots et de co-commentateurs. De telles visualisations navigables devraient permettre des approches de mot-clé-en-contexte pour le sentiment et la multimodalité.

## 4 Conclusion

La conception et le développement du prototype Vibes démontrent le potentiel de la collaboration interdisciplinaire et des méthodes de hackathon pour l'étude du discours en ligne multilingue en Afrique australe. Le prototype et l'interface constituent une première étape vers des outils d'analyse de la communication en ligne multilingue. Nos interactions lors du hackathon nous ont aidés à remettre en question le biais monolingue, à documenter l'importance des pratiques de translanguaging et à mieux comprendre les dynamiques des publics en ligne dans le Sud global. L’expertise interdisciplinaire de l’équipe et la méthode du hackathon ont joué un rôle important dans l’évaluation des outils NLP.

Cet effort reflète également les défis pratiques rencontrés lors de l'analyse de données multilingues, tels que l'incapacité des outils standard de TAL à identifier avec précision les langues dans des textes mixtes anglais/isiXhosa, la difficulté d'analyser syntaxiquement l'alternance codique et les orthographes non standard, et la nécessité de prendre en compte les emojis et autres indices multimodaux qui portent un sens dans le contexte.

## Limites

Cet article visait à relever les défis posés par les données graphocentriques que les outils TAL standard ont du mal à traiter en raison de leur conception monolingue. Ce faisant, nous avons introduit Vibes, une interface prototype développée pour analyser et visualiser des données de médias sociaux multilingues et à commutation de code, en particulier des formes paralinguistiques multimodales qui intègrent des emojis, mais certaines limitations subsistent.

Tout d'abord, nous n'avons pas pu surmonter les défis d'analyse syntaxique, en particulier les changements de code inter-mots, qui sont typiques dans les textes utilisés pour nos expériences. Deuxièmement, le langage tabou local, y compris les jurons, les insultes et les discours de haine, n’était pas signalé de manière fiable par les bibliothèques NLP standard. Ce type d'analyse est important pour le type de données que nous avons utilisées dans nos expériences.

Troisièmement, l'étiquetage manuel des langues autres que l'anglais s'est avéré chronophage, soulignant les défis liés à l'extension des analyses à plusieurs langues. En outre, notre analyse était limitée dans sa couverture des données afrikaans, qui auraient pu être mieux soutenues par les outils existants, limitant la généralisabilité de nos résultats dans toutes les langues sud-africaines.

## Remerciements

Nous sommes reconnaissants pour le DigiMethods et le DHASA Hackathon organisé par l'Université d'Eswatini en 2024. L'événement a permis à des chercheurs issus de divers horizons de collaborer sur des outils de Humanités Numériques. Nous reconnaissons avec gratitude le soutien du Centre sud-africain pour les ressources linguistiques numériques (SADiLaR), de l'Université d'Eswatini et de l'Association des Humanités Numériques d'Afrique Australe (DHASA) pour le financement du hackathon. Des remerciements particuliers sont également dus à Menno van Zaanen, Anelda van der Walt, Alette Schoon et Johannes Sibeko pour leur dévouement dans l'organisation et la facilitation du hackathon. Nous apprécions les commentaires utiles des réviseurs de ce document.

Certains calculs ont été effectués à l'aide d'installations fournies par l'équipe ICTS High Performance Computing de l'Université du Cap: https://hpc.uct.ac.za – https://doi.org/10.5281/zenodo.10021612

## Notes

Les auteurs 1, 2, 3 et 4 de cet article ont constitué l'équipe du hackathon. Les ressources linguistiques de l'équipe comprenaient l'isiZulu, le Sesotho, l'isiXhosa, le Setswana, le Siswati, l'Afrikaans et l'anglais, tandis que les origines disciplinaires comprenaient l'informatique, les études médiatiques et la linguistique.

2 Le canal YouTube peut être consulté à l'adresse https://www.youtube.com/@cmtvsa

## Références

Rami Al-Rfou, Bryan Perozzi, and Steven Skiena. 2013. Polyglot: Distributed word representations for multilingual nlp. In Proceedings of the Seventeenth Conference on Computational Natural Language Learning Sofia, Bulgaria, volume 17, pages 183–292.

Neville Alexander. 1989. Language policy and national unity in south africa/azania.

Paul Baker, Costas Gabrielatos, Majid KhosraviNik, Michał Krzyżanowski, Tony McEnery, and Ruth Wodak. 2008. A useful methodological synergy? combining critical discourse analysis and corpus linguistics to examine discourses of refugees and asylum seekers in the uk press. Discourse & Society, 19(3):273–306.

Leslie Barratt. 2018. Monolingual bias. In The TESOL Encyclopedia of English Language Teaching, pages 1–7. Wiley-Blackwell.

Tanja Bosch. 2022. Decolonizing digital methods. Communication Theory, 32(2):298–302.

Suresh Canagarajah. 2013. Translingual Practice: Global Englishes and Cosmopolitan Relations. Routledge, London and New York.

Steven Coats. 2018. Skin tone emoji and sentiment on twitter. arXiv preprint arXiv:1805.00444.

Zakeera Docrat and Russell H. Kaschula. 2024. Approaches to interpreting emojis as evidence in south african courts: A forensic linguistic perspective. South African Journal of African Languages, 44(2):180–187.

Tessa Dowling, Kay McCormick, and Charlyn Dyers. 2019. Language contact in cape town. In Rajend Mesthrie, editor, English in Multilingual South Africa: The Linguistics of Contact and Change, pages 129–150. Cambridge University Press, Cambridge.

Thomas Hylland Eriksen and Riaan Oppelt. 2025. Postapartheid diversification through afrikaaps: language, power and superdiversity in the western cape. Ethnic and racial studies, 48(9):1762–1777.

Henri-Count Evans and Yossabel Chetty. 2023. Mapping emojis across three languages in south africa: Using language as a subtext of culture to understand commonalities and differences in a heterogeneous society. Digimethods Winterschool (19-22 June 2023): Rhodes University. [Seminar presentation].

Vyvyan Evans. 2017. The Emoji Code: How Smiley Faces, Love Hearts and Thumbs Up Are Changing the Way We Communicate. Michael O'Mara Books, London.

Nelson Flores and Jonathan Rosa. 2015. Undoing appropriateness: Raciolinguistic ideologies and language diversity in education. Harvard Educational Review, 85(2):149–171.

Ofelia García and Ricardo Otheguy. 2019. Plurilingualism and translanguaging: Commonalities and divergences. International Journal of Bilingual Education and Bilingualism, 23(1):17–35.

Ludwig Gerhardt. 2020. Reflections on the history of african language classification. In Rainer Vossen and Gerrit J. Dimmendaal, editors, The Oxford Handbook of African Languages (First edition), pages 125–136. Oxford University Press, Oxford. hatebase.org. 2025. Hatebase.

Adam Haupt. 2017. Mix en meng it op: Emile yx?'s alternative race and language politics in south african hip-hop. M/C Journal, 20(1).

Ellen Hurst. 2020. Language birth: Youth/town language. In Rainer Vossen and Gerrit J. Dimmendaal, editors, The Oxford Handbook of African Languages (First edition), pages 843–857. Oxford University Press, Oxford.

Clayton J. Hutto and Eric Gilbert. 2014. Vader: A parsimonious rule-based model for sentiment analysis of social media text. In Proceedings of the International AAAI Conference on Web and Social Media, volume 8, pages 216–225.

Sirpa Leppänen and Shaila Sultana. 2023. Digital multilingualism. In Marilyn Martin-Jones and Deirdre Martin, editors, The Routledge Handbook of Multilingualism, pages 281–298. Routledge, London.

Indika Liyanage and Suresh Canagarajah. 2023. Lessons for decolonization from pre-colonial translingualism. In Carolyn McKinney, Pinky Makoe, and Virginia Zavala, editors, The Routledge Handbook of Multilingualism, 2nd edition, pages 3–16. Routledge, Abingdon, UK.

Baldwin T Lui, M. 202. langid.py: A standalone language identification tool [code].

Sinfree Makoni. 2003. From misinvention to disinvention of language: Multilingualism and the south african constitution. In Sinfree Makoni, Geneva Smitherman, Arnetha F. Ball, and Arthur K. Spears, editors, Black Linguistics: Language, Society, and Politics in Africa and the Americas, pages 132–153. Routledge, London and New York.

Sinfree Makoni and Alastair Pennycook. 2005. Disinventing and (re)constituting languages. Critical Inquiry in Language Studies, 2(3):137–156.

Raj Mesthrie. 2006. Language, transformation and development: a sociolinguistic appraisal of post-apartheid south african language policy and practice. Southern African linguistics and applied language studies, 24(2):151–163.

Walter D Mignolo. 2012. Local histories–global designs: Coloniality, subaltern knowledges, and border thinking. Princeton University Press, Princeton, NJ.

James Milroy. 2001. Language ideologies and the consequences of standardization. Journal of Sociolinguistics, 5(4):530–555.

Respect Mlambo, Valencia K Wagner, and Nomsa J Skosana. 2025. Comparing machine translation and human translation for south african languages. Stellenbosch Papers in Linguistics Plus, 69(1):1–16.

Nkazimlo Ngcungca and Johannes Sibeko. 2024. Unmasking deception: An exploratory study of viewers' attitudes towards romantic betrayal. Journal of the Digital Humanities Association of Southern Africa, 5(1):1–15.

Monika Obrocka, Charles Copley, Themba Gqaza, and Eli Grant. 2019. Prevalence of code mixing in semi-formal patient communication in low resource languages of south africa. arXiv preprint arXiv:1911.05636.

Ricardo Otheguy, Ofelia García, and Wallis Reid. 2015. Clarifying translanguaging and deconstructing named languages: A perspective from linguistics. Applied Linguistics Review, 6(3):281–307.

Stijn Peeters and Sal Hagen. 2022. The 4cat capture and analysis toolkit: A modular tool for transparent and traceable social media research. Computational Communication Research, 4(2):571–589.

Bernhard Rieder. 2015. Youtube data tools. https://ytdt.digitalmethods.net. Version 1.42 [Software].

Zelalem Sintayehu Shibeshi. 2025. Emoji and multilingual social media text analysis code. https://github.com/zelalems/codeswitching/. GitHub repository.

Alexia Smit and Tanja Bosch. 2020. Television and black twitter in south africa: Our perfect wedding. Media, Culture & Society, 42(7-8):1512–1527.

Gabriele Sommer. 2020. Pidgin and creole languages. In Rainer Vossen and Gerrit J. Dimmendaal, editors, The Oxford Handbook of African Languages (First edition), pages 889–898. Oxford University Press, Oxford.

Christopher Stroud. 2020. Multilingualism in south african education: A southern perspective. In Rajend Mesthrie, editor, English in Multilingual South Africa: The Linguistics of Contact and Change, pages 311–330. Cambridge University Press, Cambridge.

Marion Walton. 2024. Visual methods and multimodal digital research: Building skills, infrastructure and supportive communities of practice. Centre for Film and Media Studies, Cape Town. [Seminar presentation].

Quentin E Williams. 2016. Ethnicity and extreme locality in south africa's multilingual hip hop ciphas. In Raciolinguistics. Oxford University Press, New York.

Kaya Yurieff. 2021. Sorry, millennials. The emoji isn't cool anymore | CNN Business.

## 5 Annexe A : Visualisations

Commentaires sur la controverse autour de la publicité raciste de Clicks

L'utilisation d'emojis dans le jeu de données Clicks

p08-01.png

Figure 2: Emojis fréquemment utilisés dans l’ensemble de données Clicks, produit avec 4cat.uct.ac.za

## 5.1.2 Canal SABC

p08-02.png

Figure 3 : Emojis de toutes les vidéos SABC (Clicks)

p08-03.png

Figure 4 : Mots les plus associés aux emojis de toutes les vidéos SABC (Clicks)

## 5.1.3 Chaîne YouTube sud-africaine

p08-04.png

Figure 5 : Emojis de la vidéo YouTube de SA (Clics)

p08-05.png

Figure 6 : Mots les plus associés aux emojis d'une chaîne YouTube de YouTubeur sud-africain (Clicks)
