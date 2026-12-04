> Machine translation (fr) of "Current State, Challenges and Opportunities for Natural Language Processing Research and Development in Africa: A Systematic Review" by Chesire Emmanuel, Kipkebut Andrew, https://openreview.net/forum?id=9CsL0PvDDV, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ÉTAT ACTUEL, DÉFIS ET OPPORTUNITÉS POUR LA RECHERCHE ET LE DÉVELOPPEMENT DU TRAITEMENT AUTOMATIQUE DES LANGUES EN AFRIQUE : UN EXAMEN SYSTÉMATIQUE

Chesire Emmanuel, Kipkebut Andrew

**Affiliations**  
Chesire Emmanuel  
Department of Computer Science,  
Kabarak University  
Kipkebut Andrew  
Department of Computer Science,  
Kabarak University

## RÉSUMÉ

Le traitement automatique des langues (TAL) a récemment attiré beaucoup d'attention pour représenter et analyser les calculs du langage humain, comme en témoigne la publication de modèles sophistiqués de grands modèles de langage (LLM) tels que GPT 4, Llama, Claude et Gemini, entre autres. Alors que le TALN progresse à l'échelle mondiale, son évolution en Afrique présente une tout autre histoire. Cette revue systématique analyse l'état actuel, les défis et les opportunités de la recherche et du développement en TALN en Afrique. Nous avons examiné 20 articles récemment publiés qui se concentrent sur le TALN africain. Nous avons examiné les outils et les ressources actuellement disponibles pour le traitement du TALN dans les langues africaines. Cette revue propose également quelques opportunités pour l’écosystème africain du NLP ainsi qu’un cadre d’inclusion.

## 1 INTRODUCTION

Le TALN est devenu l'un des domaines de recherche concurrentiels en intelligence artificielle (IA) grâce à la disponibilité d'une grande quantité de contenu généré par les utilisateurs (Oueslati et al., 2020). De nombreux chercheurs ont décrit le TALN comme un domaine de recherche qui explore la façon dont les ordinateurs peuvent être utilisés pour comprendre et manipuler les langues dans le texte et la parole (Kaur1 et al. , (2014)). Liddy et al (2017) définissent le TALN comme une gamme théoriquement motivée de techniques compliquées pour analyser et représenter des textes naturels. Les applications NLP comprennent un certain nombre de domaines d'études tels que la traduction automatique, l'appariement de modèles, l'analyse des sentiments et la reconnaissance vocale qui a apporté de nombreux changements radicaux dans la vie des gens (Chowdhury, 2023) (Jusoh et al., 2007 ).

Ces dernières années, l’état de la TALN a connu une révolution avec de nombreuses percées significatives avec l’émergence de l’intelligence artificielle (Lu, 2016). Cela est dû à l'augmentation des données numérisées qui est l'une des principales exigences pour l'entraînement des modèles de TALN de pointe (Azunre et al., 2021). Par conséquent, il y a eu plusieurs nouvelles applications du NLP dans différents domaines tels que le diagnostic médical, les systèmes de traduction, les générateurs de texte et les chatbots. Le TALN a également fait des progrès en permettant aux chercheurs de réutiliser des données obtenues dans différents laboratoires et de les adapter à leurs problèmes spécifiques, ce qui est vaguement appelé apprentissage par transfert (Rosenstein et al., 2005).

Malgré tous ces avantages, l'état du TAL en Afrique, désigné sous le nom de TAL africain, qui abrite plus de 2000 langues autochtones (Eberhard et al, 2015), n'est pas aussi bien étudié que celui des langues très dotées en ressources comme l'anglais et le français, qui ont atteint des résultats à l'état de l'art dans les applications de TAL. Certaines des langues qui ont été étudiées sont le swahili, le zoulou, le haoussa, le yoruba et l'idris. Le TAL africain fait face à des défis sans précédent malgré le fait qu'il représente 20 % de la population mondiale, tandis que peu ou pas de recherches ont été menées sur le TAL (Zakari et al., 2021).

Au fil des ans, il y a eu des publications et des recherches sur les langues africaines afin de commencer à identifier où se situe le problème et de commencer à combler les lacunes. Pourtant, malgré le nombre croissant d'études sur le traitement automatique des langues africaines, aucune revue exhaustive de la littérature sur l'état actuel du traitement automatique des langues africaines n'a été réalisée. Nous avons donc décidé qu'une revue systématique de la littérature est depuis longtemps nécessaire et nous estimons essentiel qu'une revue sur l'état du traitement automatique des langues africaines soit importante. Nous visons également à fournir le premier article de revue qui analyse les résultats de différents groupes de recherche décrivant l'état du TAL africain.

Compte tenu de cela, avec cette revue, nous visons à contribuer sur trois fronts. Premièrement, nous visons à offrir une vue d'ensemble méthodologique de l'état du TAL en Afrique et à proposer un guide au chercheur visant à s'immerger dans le domaine du TAL, en particulier du TAL en Afrique. Deuxièmement, nous essayons de passer en revue et d'illustrer l'état actuel des différentes applications du TAL en Afrique. Enfin, nous présentons et explorons les défis rencontrés par les chercheurs d’AfricanNLP et donnons un aperçu de la façon dont une croissance inclusive peut être réalisée. Notre espoir est que cet article clarifie la situation actuelle du TAL en Afrique, la rendant claire pour tous les passionnés de TAL pour les langues africaines.

## 2 MÉTHODOLOGIE D'EXAMEN DE LA LITTÉRATURE

Pour cet article, nous avons utilisé une revue systématique de la littérature (SLR) pour la découverte et l'évaluation du TALN en Afrique. Les directives Reporting Items for Systematic Reviews and Meta-Analyses (PRISMA) (Moher et al., 2015) ont été utilisées pour identifier et synthétiser les résultats des études précédentes. Les articles et revues examinés dans cette étude proviennent de deux sources principales. La première source provenait de deux bases de données savantes qui incluent à la fois des revues et des articles de conférence : Web of Science, Science Direct et Google Scholar. Nous avons interrogé les bases de données en utilisant les mots de recherche suivants ("NLP" + "Afrique"). Nous avons également localisé tous les articles qui mentionnaient le TALN et les langues à ressources limitées pour déterminer s'ils étaient pertinents pour cette étude. La deuxième source est constituée des articles de conférence de l'Africa NLP 2023 qui s'est tenu au Rwanda et a rassemblé tous les passionnés de TALN à travers l'Afrique. Il y avait 31 articles publiés de la conférence dont nous avons trouvé 16 utiles pour cette revue. Cependant, certaines des revues et articles de conférence que nous n'avons pas inclus n'ont pas été publiés ou indexés sur un site web de revues réputées.

En outre, les critères d’inclusion et d’exclusion suivants ont été utilisés pour décider des articles de recherche à inclure dans l’étude finale : (a) Les articles sélectionnés pour cette revue datent de 2010 à 2023. La raison pour laquelle cette période a été sélectionnée est que le TAL en Afrique est un domaine relativement nouveau et n'avait pas été exploré l'année précédente, il y a quelques articles qui traitent du TAL en Afrique avant cette période, mais leur pertinence pour cette revue et l'avenir du TAL en Afrique est minime ; (b) les articles publiés dans des revues et des conférences, les autres formes de publication (articles de travail non publiés, mémoires de maîtrise et thèses de doctorat, journaux et livres, etc.) n'ont pas été inclus ; (d) les articles impliquant des langues en Afrique. Les articles qui ne répondaient pas aux critères d'inclusion ont été exclus. Finalement, après un examen final de tous les articles sélectionnés, seuls 20 articles de toutes les revues et de tous les documents de conférence ont été jugés pertinents pour cette revue. Nous avons ensuite effectué une analyse de nuage de mots de tous les résumés des articles utilisés pour cette étude afin d'identifier certains des mots communs à tous les articles. La figure 1 montre la procédure de sélection des articles.

p02-01.png

Figure 1: Diagramme PRISMA de l'examen systématique

Tableau 1 : Critères d'inclusion et d'exclusion

p03-01.png

## 3 L'ÉTAT DU TAL AFRICAIN

Le paysage du TALN en Afrique est étroitement lié aux efforts mondiaux dans le domaine, avec des préoccupations croissantes de la part des chercheurs et des organismes littéraires pour aborder les défis et les opportunités dans le domaine. Dans cette section, nous passons en revue les contributions clés des travaux précédents réalisés dans le cadre du TALN en Afrique. Cette section analyse également ces articles et ces articles de recherche pour faire la lumière sur les progrès actuels du TALN dans le continent.

## 3.1 JEUX DE DONNÉES LINGUISTIQUES EN TAL AFRICAIN

Au fil des ans, il y a eu une disponibilité croissante de jeux de données pour diverses tâches et applications de TALN. MASAKHANEWS, introduit par Adelani e al.(2023), est un jeu de données multilingue pour classer des articles de presse dans 16 langues africaines différentes, typologiquement et structurellement diverses, y compris l'anglais et le français. Mohammad et al (2023) présentent AfriSenti, une analyse de sentiment pour 14 langues africaines dont le portugais mozambicain. Adelani et al. (2021) introduit en outre MASAKHANER, un modèle de reconnaissance d'entités nommées pour 21 langues africaines. Oquendo et al. (2023) ont créé AfriQA, un ensemble de données pour répondre à des questions qui comprend plus de 12 0000 exemples dans 10 langues africaines. Enfin, l’ensemble de données MAFAND-MT (Adelani et al., 2022) conçu pour la traduction automatique, contenant 16 langues africaines avec des traductions professionnelles, en se concentrant sur le domaine de l’actualité.

## 3.2 TRADUCTION AUTOMATIQUE

Adelani et al. (2022) ont travaillé à l'amélioration de la traduction automatique pour 15 langues africaines. Ils ont utilisé des modèles pré-entraînés, T5, mBART et mT5, pour développer AfriByT5, AfriMT5 et AfriMBART. Les nouveaux modèles ont aidé à étudier la traduction automatique dans des contextes zero-shot et hors-domaine. Ils ont conclu que le pré-entraînement de ces modèles était efficace pour ajouter de nouvelles langues aux modèles pré-entraînés. Ogundepo et al. (2022) ont entraîné AfriTeVa, un modèle de langage encodeur-décodeur à partir de zéro. Ils se sont concentrés sur 10 langues africaines et l'anglais. Dans un effort connexe, Adelani et al. (2022) ont étudié comment exploiter les modèles pré-entraînés pour traduire du texte dans 16 langues africaines. Dossou et al. (2022) introduit MMTAfrica, un système de traduction multilingue pour 6 langues africaines, Duh et al. (2020) a établi une référence pour la traduction du somali et du swahili en utilisant un système de traduction neuronale de pointe sur deux langues africaines. De même, Abott et al. (2019) ont travaillé sur un modèle de traduction automatique pour les langues africaines, en appliquant les techniques actuelles de traduction automatique neuronale pour améliorer leurs performances. Traduction automatique.

## 3.3 MODÈLES PRÉ-ENTRAÎNÉS MULTILINGUES

XLM-R, mBERT et mT5 (Goyal et al., 2021)(Xue et al., 2021) ont étendu l’utilisation de la modélisation linguistique pour inclure plusieurs langues à la fois. En pré-entraînant de grands modèles de transformeurs sur plus de 100 langues, il a démontré à quel point ces modèles multilingues peuvent être efficaces sur plusieurs tâches, même pour les langues peu dotées. Le succès de ces modèles peut être lié à l'utilisation d'un vocabulaire commun, la capacité des modèles à apprendre des représentations généralisables, et leurs motifs, selon une recherche d'Artetxe et al (2018). Cependant, ces modèles couvrent quelques langues africaines. Oqueji at al. (2022) a adopté une approche différente en pré-entraînant un modèle multilingue à partir de zéro avec seulement une petite quantité de données pour un certain nombre de langues africaines. Cette méthode a été appelée « pré-entraînement smalldata », qui n'utilise qu'une petite quantité de données et s'est avérée très efficace. Ils ont pu créer des petits modèles tout aussi bons, voire parfois meilleurs, que des modèles plus grands entraînés avec beaucoup plus de données. Suite à cela, Oladipo et al (2022). a examiné comment la taille du vocabulaire et d'autres facteurs affectent la performance des modèles basés sur AfriBERTa.

## 3.4 PAROLE

Des mesures importantes ont été prises pour recueillir des ensembles de données sur la parole pour les langues africaines à faibles ressources. Pour la famille des langues bantoues Niger-Congo, 8 ensembles de données ont été compilés (Doumbouya et al, 2021). Addat et al. (2023) ont collecté un corpus pour le Mboshi, Oktem et al. (2021) pour le swahili congolais qui a été utilisé pour le soutien humanitaire pendant la pandémie de Covid-19, et un corpus de reconnaissance automatique de la parole pour le Maninka, le Susu et le Pular par Doumbouya et al. (2021). De plus, des jeux de données pour l'Amharaic, le Swahili et le Wolof, parmi quelques autres, ont été mis à disposition du public (Gauthier et al. 2016). Les efforts de recherche ont également ciblé les langues est-africaines et les langues sud-africaines.

## 3.5 GRANDS MODÈLES DE LANGAGE

La recherche sur les grands modèles de langage (LLMs) pour les langues africaines est encore un domaine émergent. Ojo et al. (2023) ont mené une étude sur trois LLM populaires: mT0 et LLaMa 2, et GPT-4. Ils ont évalué ces modèles sur cinq tâches différentes — classification des sujets d'actualité, analyse de sentiments, traduction automatique, systèmes de questions-réponses et reconnaissance d'entités nommées — couvrant 30 langues africaines de différentes familles linguistiques et régions. De là, ils ont conclu que ces modèles ne fonctionnent pas bien sur les langues africaines par rapport aux langues à ressources élevées.

## 4 DÉFIS DU TAL AFRICAIN

Après avoir examiné attentivement les articles, les défis identifiés dans le TALN africain, tels qu'identifiés à partir des articles examinés, sont multifacettes et complexes. Ils couvrent de nombreuses questions, mais certains des défis communs sont;

## 4.0.1 MANQUE DE RESSOURCES

Malgré la disponibilité des ressources numériques, il y a eu un focus relativement minimal sur les langues africaines dans la linguistique de corpus. Le manque de jeux de données étiquetés suffisants a limité l'entraînement d'outils NLP efficaces pour plusieurs langues africaines natives. Néanmoins, certaines langues sous-dotées n'ont pas accès à un corpus Wikipedia, que les chercheurs ont extrait et utilisé pour divers projets NLP. . Des études, comme celles sur VoxMg pour la langue malgache (Ramanantsoa, 2023) et la reconnaissance automatique de la parole (ASR) pour le dagbani (Azunre et al., 2033), soulignent la nécessité urgente de développer des jeux de données pour soutenir les progrès en TALN. L'introduction d'ensembles de données adaptés aux modèles séquence-à-séquence, comme AfriTeVa (Ogundepo et al., 2022), illustre le potentiel d'exploiter les méthodes de pré-entraînement des « petites données ».

## 4.0.2 Manque de chercheurs en TALN et communautés TALN inclusives

En plus du manque d’ensembles de données africains de TALN, l’Afrique fait également face à une pénurie de chercheurs en TALN. Par exemple, en 2018, les institutions africaines ne représentaient que 5 des 2695 affiliations lors des grandes conférences sur le TAL (Caines, 2019). Cela a conduit à une situation où les chercheurs sont isolés et dispersés à travers le continent, ce qui entrave la collaboration et la participation aux activités et événements de recherche. En outre, trouver des ressources de données existantes est difficile, car elles sont souvent publiées dans des revues à accès restreint ou non disponibles sous forme numérique.Le manque de communautés inclusives de traitement du langage naturel (NLP) dans des domaines de perspectives, d'origines et de voix diverses représente un défi important dans ce domaine.

## 5 OPPORTUNITÉS POUR LE TAL AFRICAIN

De la revue, Africa NLP se trouve à la croisée des chemins, faisant face à plusieurs défis uniques en raison de sa nature diversifiée, comme discuté dans la section des résultats. Pourtant, au sein de ces défis se trouvent des opportunités significatives de croissance et d'innovation. Dans cette section, nous discutons des opportunités qui s'offrent à Africa NLP en nous basant sur les articles passés en revue.

## 5.1 CRÉATION DE POLITIQUES POUR AUTORISER L'ACCÈS AUX DONNÉES

Les données jouent un rôle significatif dans l'entraînement des modèles d'apprentissage automatique et le développement de l'IA en Afrique. Pour remédier à certains des défis abordés dans la section des résultats, les chercheurs ont besoin d'un accès à des données étendues et de haute qualité pour l'entraînement de leurs modèles. Pour assurer un environnement plus propice au développement de modèles plus afrocentriques, le continent africain doit adopter un cadre de politique continentale des données qui assurera un accès équitable aux données. Comme l'état actuel, la plupart des pays africains ont des politiques de données qui gardent leurs territoires entravant la collaboration des chercheurs comme en témoigne le programme de langue africaine AI4D (Siminyu et al., 20211).

## 5.2 RECHERCHE COLLABORATIVE

La recherche collaborative au niveau régional est essentielle pour développer un modèle de TAL plus inclusif pour le continent. Cette collaboration peut s'étendre aux politiques fiscales, aux politiques d'accès aux données et aux politiques de gouvernance des données. La coopération régionale est cruciale pour établir des accords de partage de données entre les pays, permettant l'accès à un spectre plus large de données publiques.

## 5.3 Développement d'une IA éthique

L'établissement de lignes directrices éthiques pour l'IA, y compris les applications de TALN, garantit le développement et le déploiement responsables de la technologie. Les lignes directrices éthiques jouent un rôle très important dans le développement de modèles de TALN responsables. Récemment, l'état mondial du TALN a connu une croissance rapide avec l'introduction récente de modèles de langage plus complexes et plus performants, ce qui affecte à son tour les différents aspects de la société africaine. Maintenant plus que jamais, nous avons besoin de fortes considérations éthiques pour gouverner et réguler ces modèles afin de garantir que la culture et la société africaines soient préservées. Ces directives aborderont les biais et les faibles performances des modèles actuellement disponibles et ceux développés à l'avenir comme discuté dans.

## 5.4 DÉVELOPPEMENT INCLUSIF

Politiques qui prônent un développement inclusif et l'implication des communautés locales dans le développement des modèles de TALN. Étant donné l'impact potentiel du TALN, il est crucial d'impliquer activement les communautés locales dans le processus de développement, soulignant l'importance de la compréhension des besoins des utilisateurs et des sensibilités culturelles. De plus, les chercheurs en TALN devraient adopter des cadres et des approches qui privilégient l'implication des communautés locales. Un cadre plus inclusif tel qu'expliqué par Malvika et al. (2023), où les utilisateurs affectés par la technologie sont hautement prioritaires. La figure ci-dessous montre le cadre proposé basé sur l'inclusion communautaire. Approche d'inclusion communautaire proposée (Malvika, 2023)

p05-01.png

Figure 2 : Approche d’inclusion communautaire proposée (Malvika, 2023)

## 6 DISCUSSION ET RECHERCHES FUTURES

Cet article de revue explore l'état actuel du TAL pour les langues africaines, en examinant à la fois les défis prévalents et les opportunités émergentes. Les résultats fournissent aux chercheurs en TAL une vue d'ensemble de l'état actuel de AfricaNLP.

Tout d'abord, l'examen a identifié les documents académiques à inclure dans l'enquête par le biais d'une approche d'examen systématique de la littérature, en suivant le cadre PRISMA. Bien que de nombreuses études aient été réalisées sur le TALN africain, un nombre limité seulement ont été incluses dans cette revue. Cela était dû à la duplication et à la redondance dans la méthodologie et les résultats de la recherche malgré le fait qu'ils se concentraient sur différentes langues. Ces dissemblances soulèvent des questions concernant l'inclusivité et la représentativité des tentatives contemporaines de TALN. Cela indique la nécessité de mener des recherches en tenant davantage compte des autres langues à faibles ressources.

Deuxièmement, la revue discute plus en détail des défis auxquels est confronté le TALN africain, un défi qui se démarque, le manque de corpus numérique pour le traitement et l'entraînement des modèles et des outils de TALN. Plusieurs technologies innovantes ont été employées par les chercheurs pour traiter ce problème de rareté des données, comme l'exploitation du pré-entraînement sur des "petites données" tel que réalisé par AfriTeVA (Ogundepo, 2022), montrant une nouvelle façon de développer des modèles de TAL avec des ressources de données limitées. Ces méthodologies permettent non seulement de relever le défi de la rareté des données, mais présentent également des opportunités pour des applications de TALN plus précises et efficaces dans diverses langues africaines. Cela indique que ces stratégies devraient être améliorées par les études futures afin d'identifier leur expansibilité et leur adéquation pour d'autres tâches et langues de TALN.

La revue explore en outre les opportunités émergentes pour le TALN en Afrique. Plusieurs opportunités ont été discutées, la revue souligne l'importance de l'engagement communautaire dans la création de jeux de données et le développement de modèles. Un tel cas est le programme AI4D pour les langues africaines (Siminyu et al., 2021), qui démontre clairement comment l'implication de la communauté peut faire partie de la création de jeux de données et du développement de modèles. Ces interventions sont susceptibles d'augmenter l'impact de la recherche en TALN, conduisant à un écosystème de recherche plus intégratif. De plus, les approches participatives, adoptées par les projets de traduction automatique ciblant les langues africaines (Siminyu et al., 2021), recèlent un potentiel pour l'avenir du TALN africain.

Enfin, nous espérons que cette revue améliorera notre compréhension de l'état actuel du TALN sur le continent, mettant en lumière les défis et les opportunités vers une approche afrocentrique du TALN. Nous espérons également que cette revue apporte des éclairages tant pour le TALN africain que mondial sur la manière dont l'inclusivité peut être atteinte dans l'écosystème du TALN. De plus, la communauté mondiale du TALN pourrait être plus inclusive en veillant à ce que les technologies du TALN servent de ponts plutôt que de barrières à l'accès à l'information et à la participation numérique de tous les groupes linguistiques et culturels dans le développement de leurs modèles et outils.

Cette revue a eu quelques limites qui nécessitent des recherches supplémentaires. Tout d'abord, le nombre d'articles analysés était relativement faible, avec seulement 20 articles examinés. Les critères d'inclusion et d'exclusion limitaient la portée des documents examinés. Par conséquent, il est conseillé que les recherches futures examinent une collection plus large d'articles afin de dépeindre clairement l'état du TAL africain. Deuxièmement, cette revue peut ne pas constituer une revue exhaustive de la littérature car la majorité des articles sélectionnés étaient des documents de conférence, notamment de AfricaNLP 2023. Les études futures peuvent inclure une plus grande variété de sources, visant à couvrir différentes perspectives. Enfin, au moment de cette revue, il y avait notamment un manque de recherche publiée sur les grands modèles linguistiques (LLM) et leur impact sur le TALN africain. Ainsi, nous avons l'intention de poser les bases de recherches ultérieures sur les LLMs et leur influence sur le continent africain.

## 7 CONCLUSION

Dans cette revue, nous avons examiné de plus près l'état actuel du traitement du langage naturel pour les langues africaines. Nous avons identifié les défis importants ainsi que les opportunités prometteuses à venir. En examinant 20 articles académiques, nous avons souligné le besoin urgent de ressources de données plus diverses et accessibles au public, une valeur pour une approche communautaire pour le développement du TAL et le potentiel des méthodologies inclusives et participatives dans la recherche en TAL. Malgré les défis rencontrés, des stratégies innovantes et des efforts collaboratifs ouvrent la voie à des avancées dans le TAL africain. Cependant, la revue souligne également la nécessité pour les recherches futures d'élargir leur champ d'action, d'intégrer une plus grande variété de sources et d'explorer l'impact des grands modèles de langage sur le paysage du TAL du continent. Nous espérons que cette revue améliorera la compréhension du TAL africain et inspirera également une communauté mondiale du TAL plus inclusive, engagée à garantir que la technologie serve de pont à l'accès à l'information et à la participation numérique pour tous les groupes linguistiques et culturels.

## RÉFÉRENCES

A. Caines, "The Geographic Diversity of NLP Conferences," Marek Rei, Oct. 04, 2019.

Adebara, A. A. Elmadany, and M. Abdul-Mageed, "Improving African Language Identification with Multi-task Learning," openreview.net, Apr. 15, 2023.

A. Öktem, E. DeLuca, R. Bashizi, E. Paquin, and G. Tang, "Congolese Swahili Machine Translation for Humanitarian Response," arXiv.org, Mar. 19, 2021

C. C. Emezue and B. F. P. Dossou, "MMTAfrica: Multilingual Machine Translation for African Languages," ACLWeb, Nov. 01, 2021. https://aclanthology.org/2021.wmt-1.48.

C. Babirye et al., "Building Text and Speech Datasets for Low Resourced Languages: A Case of Languages in East Africa," repository.maseno.ac.ke, 2022

D. Ifeoluwa Adelani et al., "MasakhaNEWS: News Topic Classification for African languages," arXiv e-prints, p. arXiv–2304, 2023,

D. I. Adelani et al., "MasakhaNER: Named entity recognition for African languages," Transactions of the Association for Computational Linguistics, vol. 9, pp. 1116–1131, 2021

D. Ifeoluwa Adelani et al., "A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation," arXiv e-prints, p. arXiv–2205, 2022,

E. Gauthier, L. Besacier, and S. Voisin, "Automatic Speech Recognition for African Languages with Vowel Length Contrast," Procedia Computer Science, vol. 81, pp. 136–143, 2016, doi: https://doi.org/10.1016/j.procs.2016.04.041.

F. Ramanantsoa, "VoxMg: An Automatic Speech Recognition Dataset for Malagasy," openreview.net, Apr. 15, 2023

G.Chowdhury, "Natural language processing", Annual Review of Information Science and Technology, 2003, 37. pp. 51-89, ISSN 0066-4200

I. Adebara, A. Elmadany, and M. Abdul-Mageed, "Cheetah: Natural Language Generation for 517 African Languages," arXiv.org, Jan. 10, 2024

I. Adebara, A. A. Elmadany, and M. Abdul-Mageed, "Improving African Language Identification with Multi-task Learning," openreview.net, Apr. 15, 2023.

J. O. Alabi, D. I. Adelani, M. Mosbach, and D. Klakow, "Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning," arXiv.org, Oct. 18, 2022. https://arxiv.org/abs/2204.06487

J. Ojo, K. Ogueji, P. Stenetorp, and D. I. Adelani, "How good are Large Language Models on African Languages?," arXiv.org, Nov. 14, 2023

K. Duh, P. McNamee, M. Post, and B. Thompson, "Benchmarking neural and statistical machine translation on low-resource African languages," 2020.

K. Siminyu et al., "AI4D - African Language Program," arXiv.org, Apr. 06, 2021. https://arxiv.org/abs/2104.02516

L.Liddy, E. Hovy, J.Lin, J.Prager, D. Radev, L.Vanderwende, R.Weischedel, "Natural Language Processing", This report is one of five reports that were based on the MINDS workshops

L. Martinus and J. Z. Abbott, "A Focus on Neural Machine Translation for African Languages," arXiv:1906.05685 [cs, stat], Jun. 2019

L. Xue et al., "mT5: A massively multilingual pre-trained text-to-text transformer," arXiv:2010.11934 [cs], Mar. 2021

N. Kaur1, V. Pushe and R Kaur,"Natural Language Processing Interface for Synonym",International Journal of Computer Science and Mobile Computing, Vol.3 Issue.7, July- 2014, pp. 638-642 ,ISSN 2320–088X.

Mastel et al., "NATURAL LANGUAGE UNDERSTANDING FOR AFRICAN LANGUAGES,"

M. Artetxe, G. Labaka, E. Agirre, and K. Cho, "Unsupervised Neural Machine Translation," arXiv:1710.11041 [cs], Feb. 2018

M. Doumbouya, L. Einstein, and C. Piech, "Using Radio Archives for Low-Resource Speech Recognition: Towards an Intelligent Virtual Assistant for Illiterate Users," arXiv.org, Apr. 27, 2021

M. Eberhard, G. F. Simons, and C. D. Fenning, "Ethnologue: Languages of the world," 2015

Moher, D.; Shamseer, L.; Clarke, M.; Ghersi, D.; Liberati, A.; Petticrew, M.; Shekelle, P.; Stewart, L.A. Preferred Reporting Items for Systematic Review and Meta-Analysis Protocols (PRISMA-P) 2015 Statement. Syst. Rev. 2015, 4, 1–9. [CrossRef] [PubMed]

M. T. Rosenstein, Z. Marx, L. P. Kaelbling, and T. G. Dietterich, "To transfer or not to transfer," 2005.

N. Goyal, J. Du, M. Ott, G. Anantharaman, and A. Conneau, "Larger-Scale Transformers for Multilingual Masked Language Modeling," arXiv (Cornell University), May 2021

O. Ogundepo et al., "AfriQA: Cross-lingual Open-Retrieval Question Answering for African Languages," arXiv.org, May 11, 2023

O. J. Ogundepo, A. Oladipo, M. Adeyemi, K. Ogueji, and J. Lin, "AfriTeVA: Extending? small data? pretraining approaches to sequence-to-sequence models," 2022.

O. Oueslati, E. Cambria, M. Ben, and H. Ounelli, "A review of sentiment analysis research in Arabic language," Futur. Gener. Comput.Syst., vol. 112, pp. 408–430, 2020, doi: 10.1016/j.future.2020.05.034

P. Azunre et al., "English-twi parallel corpus for machine translation," arXiv preprint arXiv:2103.15625, 2021

P. Azunre et al., "English-Twi Parallel Corpus for Machine Translation," arXiv.org, Apr. 01, 2021

R. Mbuvha et al., "MphayaNER: Named Entity Recognition for Tshivenda," arXiv.org, Apr. 08, 2023.

R. Y. Zakari, Z. K. Lawal, and I. Abdulmumin, "A systematic literature review of hausa natural language processing," International Journal of Computer and Information Technology (2279-0764), vol. 10, no. 4, 2021

S. Jusoh and H.M. Alfawareh, "Natural language interface for online sales", in Proceedings of the International Conference on Intelligent and Advanced System (ICIAS2007),Malaysia: IEEE,November 2007, pp. 224-228

S. H. Muhammad et al., "AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages," arXiv:2302.08956 [cs], Feb. 2023.

S. Ralethe, "Adaptation of Deep Bidirectional Transformers for Afrikaans Language," ACLWeb, May 01, 2020.

T. T. Schnoor, "Malagasy Speech Synthesis," ERA, Jan. 01, 2022.

U. Kimanuka, C. wa Maina, and O. Büyük, "Speech recognition datasets for low-resource Congolese languages," Data in Brief, vol. 52, p. 109796, Feb. 2024

Y. Lu, "Artificial intelligence: a survey on evolution, models, applications and future trends," Journal of Management Analytics, vol. 6, no. 1, pp. 1–29, 2019,
