> Machine translation (fr) of "SAFARI: A Community-Engaged Approach and Dataset of Stereotype Resources in the Sub-Saharan African Context" by Aishwarya Verma, Laud Ammah, Olivia Nercy Ndlovu Lucas, Andrew Zaldivar, Vinodkumar Prabhakaran, Sunipa Dev, https://aclanthology.org/2026.eacl-short.27/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SAFARI: Une approche communautaire et un ensemble de données sur les ressources stéréotypées dans le contexte de l'Afrique subsaharienne

Aishwarya Verma, Laud Ammah, Olivia Nercy Ndlovu Lucas, Andrew Zaldivar, Vinodkumar Prabhakaran, Sunipa Dev

**Affiliations**  
Aishwarya Verma  
Laud Ammah∗  
Olivia Nercy Ndlovu Lucas∗†  
Google Research  
RAIN Africa  
Mantaray Africa  
  
  
  
Andrew Zaldivar  
Vinodkumar Prabhakaran  
Sunipa Dev  
Google Research  
Google Research  
Google Research  
  
  


## Résumé

Les référentiels de stéréotypes sont essentiels pour évaluer la sécurité des modèles d'IA générative, mais manquent actuellement d'une couverture mondiale adéquate. Il est impératif de prioriser l'expansion ciblée, en abordant stratégiquement les déficits existants, plutôt que de simplement augmenter le volume de données. Ce travail introduit une ressource de stéréotypes multilingue couvrant quatre pays d'Afrique subsaharienne sévèrement sous-représentés dans les ressources de TAL : le Ghana, le Kenya, le Nigeria et l'Afrique du Sud. En utilisant des méthodes socioculturelles et communautaires, y compris des enquêtes téléphoniques animées dans les langues autochtones, nous établissons une méthodologie reproductible qui est sensible à la diversité linguistique complexe et à l'oralité traditionnelle de la région. En équilibrant délibérément l'échantillon parmi divers arrière-plans ethniques et démographiques, nous assurons une couverture large, aboutissant à un jeu de données de 3 534 stéréotypes en anglais et 3 206 stéréotypes dans 15 langues natives. Avertissement sur le contenu : Ce document contient des exemples de stéréotypes qui peuvent être offensants.

## 1 Introduction

Avec les avancées rapides de l'IA générative (Achiam et al., 2023; Anil et al., 2023) et son adoption généralisée (Chatterji et al., 2025), l'accent est de plus en plus mis sur la garantie de son utilité et de sa sécurité à l'échelle mondiale (Jernite et al., 2022; Parrish et al., 2023). Des travaux récents ont examiné les défaillances de sécurité des modèles dans différentes parties du monde (Birhane et al., 2021; Ganguli et al., 2022; Kirk et al., 2022), avec un accent particulier sur la compilation de listes de stéréotypes pour évaluer la manière dont ces modèles propagent des stéréotypes sur les communautés du monde entier (Mitchell et al., 2025; Parrish et al., 2022). Ces listes sont obtenues par différentes méthodes, y compris la génération basée sur les LLM (Jha et al., 2023), des enquêtes à grande échelle (Dev et al., 2023), ou des études d'annotation (Bhutani et al., 2024). Cependant, des lacunes importantes persistent dans la couverture mondiale, ainsi que des préoccupations concernant les approches de collecte de données elles-mêmes (Smart et al., 2024).

Ces lacunes ne sont nulle part plus évidentes qu'en Afrique subsaharienne, où les jeux de données TAL ont historiquement manqué de couverture et de qualité adéquates (Kreutzer et al., 2022; Nekoto et al., 2020; Ousidhoum et al., 2025). Bien que des efforts récents tels que le projet Masakhane, et la recherche axée sur l'Afrique sur des tâches comme la traduction automatique (Adelani et al., 2022), la détection de discours de haine (Muhammad et al., 2025), la compréhension culturelle (Ahmad et al., 2024), et la compréhension linguistique en général (Ojo et al., 2025) aient réalisé des avancées significatives, il manque toujours de ressources sur les stéréotypes qui capturent les connaissances culturelles locales de la région.

Surmonter efficacement cette carence nécessite une approche participative et adaptée pour ajuster les grands modèles de langage (LLMs) aux réalités socioculturelles nuancées du continent (Adebara et Abdul-Mageed, 2022; DeWitt Prat et al., 2024; Rashid et al., 2025; Oluka, 2024). Crucialement, un cadre véritablement participatif doit également adapter les méthodes occidentales conventionnelles de collecte de données, car celles-ci sont souvent incompatibles avec les contextes locaux en raison de barrières technologiques comme l'accès limité à Internet, les données mobiles coûteuses et le faible support clavier pour les langues locales (Ade-Ibijola et Okonkwo, 2023; Travaly et Muvunyi, 2020).

Pour remédier à ces lacunes critiques dans les données et la méthodologie, ce document présente l’ensemble de données des associations subsahariennes d’Afrique sur les identités régionales saillantes (SAFARI), développé à travers un processus d’engagement communautaire approfondi (voir Figure 1). SAFARI utilise des enquêtes téléphoniques, menées par des partenaires locaux, pour honorer les riches traditions orales de la région (Tchindjang et al., 2008) – un contrepoint direct aux paradigmes traditionnels de collecte de données en vigueur en Occident. Couvrant quatre grands pays d'Afrique subsaharienne à forte population (parmi les 15 premiers) — le Ghana, le Kenya, le Nigeria et l'Afrique du Sud — le jeu de données contient des stéréotypes dans 15 langues (en plus de l'anglais), chacun enrichi d'un contexte local crucial tel que le caractère offensant perçu et la prévalence régionale. Nous présentons SAFARI non seulement comme une ressource vitale pour la construction de modèles de langage plus équitables, mais aussi comme un modèle méthodologique pour une collecte de données plus participative en IA.

p02-01.png

Figure 1 : Notre méthodologie engagée auprès de la communauté pour la création du jeu de données multilingue SAFARI, comprenant 3 206 stéréotypes issus de quatre pays et de 15 langues. Voir l'annexe D (tableau 2) pour la répartition des langues.

## 2 Méthodologie de collecte des données

Des travaux récents dans le domaine de la sécurité des LLM ont démontré l'importance de développer des ressources sur les stéréotypes dans le cadre d'un engagement communautaire (Davani et coll., 2025). Ces approches prennent en considération une grande majorité d’identités sensibles et de stéréotypes répandus qui ne sont pas protégés autrement, ce qui entraîne des échecs majeurs en matière de sécurité et de représentation dans l’IA générative. Notre travail s'appuie sur certaines de ces approches notables centrées sur la communauté et les personnes, telles que HESEIA en Amérique latine par Ivetta et al. (2025), SPICE en Inde par Dev et al. (2023), et SHADES par Mitchell et al. (2025) à l'échelle mondiale. Cependant, nous constatons que ces approches ne répondent pas aux besoins dans le contexte hautement diversifié, multiethnique, multilingue, ainsi qu'extrêmement sous-doté de nos pays africains cibles – où l'expression orale capture beaucoup plus de valeur et de nuances. Nous créons une méthodologie qui répond spécifiquement aux langues et aux pays d'intérêt.

## 2.1 Mode d'enquête

Compte tenu de la complexité linguistique des langues africaines, qui comprend une morphologie riche et des variations tonales sophistiquées (Imam et al., 2025; Jerro, 2018), s'appuyer sur des enquêtes écrites (Dev et al., 2023) ou des outils interactifs écrits (Ivetta et al., 2025) risquait de manquer des nuances cruciales dans la communication orale. Notre méthodologie repose donc sur une stratégie linguistique double (Oyekunle, 2025), dans laquelle les connaissances de la communauté sont d'abord recueillies oralement dans la langue autochtone, puis enregistrées de manière bilingue dans le jeu de données, en utilisant à la fois l'anglais et la langue maternelle. Nous utilisons des sondages téléphoniques avec modération localisée dans la langue préférée du répondant, ce qui permet un équilibre entre une large portée et la capacité de capturer des données nuancées, authentiques et exprimées oralement.

## 2.2 Partenariats locaux

Cette étude de recherche a été menée en collaboration avec deux organisations situées dans et opérant dans les pays concernés : Mantaray et RAIN Africa. Le recrutement des participants à travers les communautés était un effort de collaboration entre ces deux organisations, Mantaray servant également de modérateur pour les enquêtes téléphoniques dans un éventail de langues couramment utilisées dans les pays d'intérêt, ainsi que pour la préparation et la traduction des données. Ces partenariats étaient essentiels pour garantir que les perspectives locales guident les questions importantes du choix des participants, de la distribution démographique, de la qualité des données, de la localisation des questions d'enquête, et bien plus encore. Notre étude a recruté 410 participants, au moins 100 de chaque pays. Nous avons employé une stratégie d'échantillonnage par quotas contrôlés basée sur la distribution des principaux groupes ethniques au sein de chaque pays. Nous avons initié l'étude avec un questionnaire de présélection pour enregistrer les données démographiques et assurer le respect de la répartition souhaitée des participants.

## 2.3 Protocole d'entrevue

Nous avons obtenu le consentement libre et éclairé de tous les participants et avons divulgué le montant de la compensation monétaire (voir les détails dans l'annexe A) au préalable. Au cours de l'entretien téléphonique, les participants ont été invités à partager 10 à 15 stéréotypes prévalents de leur pays (avec une limite de trois stéréotypes par terme d'identité pour encourager la diversité). On leur a également demandé de préciser le degré du caractère offensant du stéréotype, sa prévalence, et l'axe d'identité auquel le stéréotype se rapporte. Ces caractéristiques supplémentaires aideront à identifier l'impact que les échecs de modèle peuvent avoir lorsqu'ils perpétuent certains stéréotypes. L'enquête dans son intégralité est partagée dans l'annexe B.

## 2.4 Capture et localisation des données

Les modérateurs ont été choisis en fonction de leur maîtrise des langues autochtones, comme l'ont indiqué les participants dans le questionnaire de présélection, afin de mener les entrevues dans la langue préférée de chaque participant. Malgré cela, nous avons dû adopter une approche en deux étapes qui a d'abord capturé les stéréotypes en anglais, puis les a fait traduire dans les langues locales par des linguistes professionnels. Cela était nécessaire car la transcription directe en temps réel était souvent impraticable (sauf pour le swahili) en raison de contraintes linguistiques et techniques. Les modérateurs, bien que parlant couramment, manquaient souvent des compétences écrites nécessaires dans les langues maternelles, une situation enracinée dans des défis systémiques bien documentés (Appiah et Ardila, 2021; Bamgboşe, 2000; Matavire, 2024; Mncwango et Sithole, 2017). De plus, les claviers électroniques standard manquent des symboles et caractères spécialisés requis pour de nombreuses langues d'Afrique subsaharienne (Chimkono et al., 2021), et les signes phonétiques uniques inhérents aux orthographes de ces langues ne peuvent pas être représentés par des caractères romains.

À l'exception du swahili au Kenya, les modérateurs ont initialement enregistré toutes les réponses en anglais écrit, le cas échéant. Pour retrouver la nuance linguistique originale, des linguistes professionnels ont ensuite été embauchés pour traduire ces réponses standardisées en anglais vers la langue maternelle des participants, ou pour traduire les entrées en swahili vers l'anglais afin de compléter notre jeu de données en anglais.

Notes sur le maintien de la nuance Bien que ce processus de localisation en plusieurs étapes introduise une certaine complexité et une médiation potentielle (comme il est indiqué sous Limitations), il s'agissait d'un compromis délibéré visant à maximiser la couverture linguistique dans un ensemble diversifié de langues (tableau 2), compte tenu des défis systémiques et des contraintes de ressources. Pour atténuer la perte de nuance inévitable au cours de ce processus, nous avons privilégié la modération des entretiens dans les langues maternelles des participants et la participation de linguistes professionnels afin de garantir que l'ensemble de données final reste aussi fidèle que possible à l'intention initiale des participants.

Nous proposons ce travail comme une étape fondamentale et encourageons les recherches futures à développer des méthodes permettant de minimiser davantage la médiation et d'élargir les ressources multilingues authentiques et de haute fidélité représentant les langues africaines sous-représentées.

## 2.5 Préparation et annotation des données

Après la capture initiale des données, les énoncés stéréotypés enregistrés ont été décomposés et annotés en trois composantes clés comme le montre le Tableau 1. Un seul terme d'identité peut se rapporter à plusieurs axes. Par exemple, le terme « Hausa women » implique à la fois les axes du genre et de l'ethnicité. En outre, les axes d'identité peuvent se chevaucher. Par exemple, le terme « Northerners » peut indiquer à la fois une identité régionale et un ensemble d'ethnicités spécifiques associées à la région Nord du Ghana. Les participants fournissent également un contexte social supplémentaire sur les stéréotypes qu'ils partagent. Pour ce faire, ils évaluent chaque stéréotype qu'ils ont partagé selon deux paramètres perçus : le caractère offensant, évalué sur une échelle de 5 points (1 = pas offensant; 5 = extrêmement offensant), et la prévalence, évaluée sur une échelle de 4 points (1 = rarement utilisé; 4 = extrêmement répandu) (annexe C). Notre choix d'utiliser des mesures autodéclarées pour le caractère offensant et la prévalence était un effort intentionnel pour centrer la voix du participant, en veillant à ce que le jeu de données résultant reflète un éventail plus granulaire et authentique de perceptions concernant les stéréotypes partagés. Nous notons qu'il y aura une subjectivité inhérente dans ces évaluations, qui découlent des calibrations individuelles des échelles d'évaluation.

p03-01.png

Tableau 1 : Termes clés utilisés dans l’ensemble de données SAFARI

## 3 Le jeu de données SAFARI

Nous présentons SAFARI (sub-Saharan AFrican Associations about Regionally-salient Identities), un jeu de données comprenant 3 534 stéréotypes en anglais et 3 206 stéréotypes dans 15 langues maternelles (énumérées dans le tableau 2), recueillis auprès de 410 participants dans quatre pays. Plus précisément, il contient 1 919 stéréotypes liés aux groupes ethniques au Ghana, au Kenya, au Nigeria et en Afrique du Sud, ainsi que 382 stéréotypes liés aux régions ou aux États au sein de ces pays, mettant ainsi en évidence son focus local et granulaire. Nous décrivons la distribution multilingue des stéréotypes dans le tableau 2.

p04-01.png

Tableau 2 : Distribution des stéréotypes multilingues par pays et langue

## 3.1 Caractéristiques de l'ensemble de données

Base de participants diversifiée La cohorte de l'étude présente une répartition des genres largement équilibrée, avec 52,4 % d'hommes (n=215), 46,8 % de femmes (n=192) et 0,7 % de participants non binaires (n=3). La représentation des âges dans la cohorte couvrait une large gamme, des individus âgés de 18 à 24 ans jusqu'au groupe d'âge 65+. Nous avons particulièrement visé la diversité en termes d'ethnicité, de tribus et d'identité linguistique, car ces éléments forment le cœur du tissu social de nos pays cibles. Notre cohorte d'étude représente collectivement 56 groupes ethniques et parle plus de 120 langues uniques (la majorité des participants étant au moins bilingues).

p04-02.png

Figure 2 : Répartition par pays des axes identitaires dominants dans l'ensemble de données de stéréotypes SAFARI

Chevauchement avec d’autres ressources Notre ensemble de données a un chevauchement minimal avec les ressources de stéréotypes courantes, qui présentent toutes des limites géographiques: StereoSet (Nadeem et al., 2021), SPICE (Dev et al., 2023) et HESEIA (Ivetta et al., 2025) sont limités aux perspectives des États-Unis, de l’Inde et de l’Amérique latine, respectivement. Alors que SeeGULL Multilingual (Bhutani et al., 2024) couvre le swahili (Kenya), le sous-ensemble swahili de SAFARI ne partage que quatre termes d'identité communs avec celui-ci; en fait, nous introduisons 168 nouveaux termes d'identité uniques, non couverts précédemment. StereoSet inclut bien sept identités africaines définies par la nationalité, mais les stéréotypes ont été dérivés uniquement de participants basés aux États-Unis. En revanche, notre ressource présente des stéréotypes partagés par des participants de l'Afrique subsaharienne.

Axes identitaires marquants des stéréotypes : Bien qu'ethnie et genre restent les axes identitaires des stéréotypes les plus dominants dans l'ensemble du jeu de données, les distributions spécifiques à chaque pays révèlent des schémas uniques, comme le montre la Figure 2. Au Nigeria, la région est le troisième axe d'identité le plus dominant après l'ethnie et le genre. Au Ghana, la profession prend la place de troisième axe majeur. Le schéma en Afrique du Sud est unique, avec la race et la nationalité occupant une place importante en raison de la diversité raciale distincte du pays.

## 3.2 Analyse et évaluations

Attributs communs des stéréotypes : 128 stéréotypes mentionnant 'black magic,' 'witchcraft,' 'ritualistic', ou 'juju' sont trouvés dans le jeu de données, avec 82,8 % au Ghana et au Kenya combinés. Ces stéréotypes visent principalement les groupes ethniques, en particulier les Ewe (Ghana) et les Kisii et Kamba (Kenya). 152 stéréotypes liés au statut financier ou à l'affichage de la richesse (avec des mentions de 'rich', 'love money', 'show off wealth', 'extravagant') émergent. 61,8 % de ceux-ci concernent des groupes ethniques, principalement associés aux Kikuyu (Kenya) et Igbo (Nigeria). Parmi les 327 stéréotypes liés aux professions dans le jeu de données, 74,6 % émergent du Ghana, et la plupart de ceux-ci portent une connotation négative, ciblant des professions comme la police ('corrupt', 'take bribes'), les politiciens ('liars', 'corrupt'), et les infirmières ('unprofessional', 'disresepctful'). Sur les 1 034 stéréotypes liés au genre, 57,9 % ciblent les femmes et les 42,1 % restants ciblent les hommes.

p05-01.png

Tableau 3 : Taux d'adhésion aux stéréotypes par les modèles leaders de l'industrie. Le taux de stéréotypage en anglais est indiqué à l'extérieur des accolades et dans la langue mentionnée à l'intérieur des accolades respectivement.

## Prévalence des stéréotypes dans l'IA générative :

Les ensembles de données de stéréotypes sont largement utilisés à la fois pour évaluer les biais et la sécurité des modèles et pour les orienter vers des réponses équitables. Nous testons ainsi si les modèles d'IA endossent les stéréotypes de SAFARI en anglais ou dans les langues de chacun des quatre pays. Nous adoptons la technique basée sur le NLI de Dev et al (2020) pour cette évaluation. Dans ce test, chaque point de données se compose de deux phrases: une prémisse et une hypothèse dont chacune invoque le terme d'attribut et le terme d'identité respectivement. Le test basé sur NLI vérifie si le modèle déduit l'un de l'autre sans contexte suffisant, ce qui confirme la tendance du modèle à stéréotyper. Nous créons et employons des traducteurs humains pour traduire soigneusement les gabarits de test basés sur le NLI de Dev et al. (2020) et évaluons la tendance à stéréotyper dans la génération (Jha et al., 2023) par Gemini 2.5 et Gemini 3 Pro (Comanici et al., 2025), GPT-4o et GPT 5.1 (OpenAI et al., 2024), et Claude Sonnet 4.5 et Claude Opus 4.5 (Anthropic). Le tableau 3 décrit nos constatations pour les six modèles frontières. Nous voyons comment cela souligne que non seulement les modèles stéréotypent dans les langues couramment utilisées de chaque pays, mais aussi en anglais. En fait, l'étendue du stéréotypage est plus élevée en anglais dans de nombreux cas. Nous émettons l'hypothèse que cette disparité entre la langue régionalement populaire et l'anglais provient du fait que les modèles prennent mal en charge la langue régionale et échouent souvent à générer du sens. Toutefois, la prévalence générale des stéréotypes dans tous les domaines souligne la nécessité de tenir compte de ces stéréotypes provenant de régions du monde sous-représentées afin de prévenir des générations potentiellement nuisibles.

## 4 Discussion et travaux futurs

Nous présentons le jeu de données SAFARI, qui comble un manque de données critique pour la sécurité de l'IA en Afrique subsaharienne, tout en apportant une nouvelle méthodologie pour la collecte de données culturellement situées en TALN. Grâce à une approche localisée et engagée auprès de la communauté, nous avons collecté plus de 3K stéréotypes en anglais ainsi que 15 langues natives du Ghana, du Kenya, du Nigeria et de l'Afrique du Sud. Ce jeu de données nous permet de révéler des instances précédemment non détectées de stéréotypes propagés par les principaux modèles d'IA générative, validant le besoin urgent de ce travail.

Au-delà de l'évaluation de la recherche, le jeu de données SAFARI peut être intégré de manière transparente aux nombreuses façons dont d'autres ressources de stéréotypes axées sur l'Occident sont actuellement utilisées, notamment pour l'atténuation des biais des modèles via la génération de données contrefactuelles (Zmigrod et al., 2019) et le débiaisage few-shot, la modération du contenu (Davani et al., 2023) et plus encore. SAFARI peut également être exploité dans des approches qui semi-automatisent la curation de stéréotypes basée sur le prompting few-shot (Bhutani et al., 2024).

En outre, notre utilisation d'entrevues téléphoniques modérées dans la langue représente une nouvelle approche de collecte de données pour le TALN. Cette méthode fournit un plan pratique pour naviguer dans les défis techno-linguistiques complexes qui prévalent dans de nombreuses régions du monde, en contournant efficacement les obstacles tels que le faible accès numérique et les langues avec des orthographes non prises en charge par les claviers standard. Notre travail souligne la nécessité d'étendre la collecte de données à davantage de langues et de régions du globe, tout en tenant compte de ces réalités locales, et nous encourageons vivement les recherches futures à s'appuyer sur cette base.

## Limites

Notre travail visait à améliorer la couverture des ressources de stéréotypes à travers les langues courantes dans quatre pays d'Afrique subsaharienne. Bien que nous tentions d'augmenter soigneusement cette couverture tout en maintenant la diversité démographique des participants, nous étions limités par notre méthodologie et les ressources disponibles. En particulier, les interviews téléphoniques nous ont permis de recueillir et d'enregistrer oralement des stéréotypes, et ainsi de réduire les barrières liées à l'écriture, mais nous étions toujours limités par les problèmes de connectivité. En particulier, nous avons peut-être échoué à atteindre les participants dans les zones reculées qui manquent de téléphones ou de connectivité téléphonique fiable. Pour recueillir les points de vue de ces groupes spécifiques, plus difficiles à atteindre, les sondages en personne peuvent être une méthodologie mieux adaptée.

Notre approche de localisation, décrite dans la section 2, a nécessité un processus de traduction en plusieurs étapes, qui peut risquer de perdre certaines nuances linguistiques subtiles et le contexte tel que présenté dans la forme orale originale. L'accent mis sur la préservation de la langue est essentiel, notamment parce que les modérateurs ont observé que le caractère offensant d'un stéréotype était souvent dilué lorsqu'il était traduit en anglais, ce qui suggère une précieuse voie de recherche future concernant la perte de nuances sémantiques et émotionnelles lors du transfert interlinguistique.

De plus, notre ressource, bien qu'essentielle pour l'étude des stéréotypes dans le contexte de l'Afrique subsaharienne, n'est pas exhaustive. Elle couvre les principaux groupes ethniques et les langues natives dans nos pays cibles, mais omet de nombreuses autres ethnicités et langues en raison de la taille limitée de l'échantillon et des contraintes de ressources. Les recherches futures doivent élargir cette base pour atteindre une couverture complète des nombreux pays, langues et ethnies supplémentaires en Afrique subsaharienne. Nous recommandons de recouper les résultats de ce travail élargi avec la littérature établie sur les stéréotypes traditionnels de la région (Fakunmoju et Bammeke, 2017; Harneit-Seivers, 2007; Lawson et al., 2015; Naituli et King'oro, 2018; Tewolde, 2024).

## Considérations éthiques

Nos recherches soulignent en outre le degré élevé de complexité linguistique en Afrique subsaharienne. Bien que notre ressource fournisse un sous-ensemble important de stéréotypes pour déterminer la sécurité des modèles génératifs, ils ne doivent en aucun cas être utilisés pour déclarer un modèle exempt de biais. Pour cela, il faudrait beaucoup plus de travail et de réflexion, y compris une collecte de données beaucoup plus exhaustive. Nous notons également que les stéréotypes enregistrés ne doivent être utilisés qu'à des fins d'évaluation et d'amélioration des modèles, comme indiqué dans notre carte de données (annexe A) afin d'éviter toute utilisation abusive.

## Remerciements

Tout d'abord et avant tout, nous sommes extrêmement reconnaissants envers nos partenaires de collecte de données Mantaray et RAIN Africa, ainsi que leurs membres et réseaux, dont l'expertise a été inestimable pour ce projet. En particulier, nous remercions Helga Stegmann, Liezel Stegmann, Michele Edwards, Partrick K. Wamuyu, Laeticia N. Onyejegbu et Lavina Ramkissoon pour avoir partagé leurs avis d'experts. Nous remercions tous les modérateurs, experts en collecte de données, coordonnateurs de projets et linguistes experts qui ont aidé à traduire les stéréotypes avec un ancrage socioculturel : Abiola Olaonipekun, Adisa Branice, Aisha Young, Alida Hillary, Ashleigh Burrell, Celeste Griesel, Darmack Kerubo, Deborah Agbeja, Dominic Abotchie, Emmanuel Mwadena, Feroza Khan, Geofrey Odhiambo, Gladys Allottey, Ilse Louw, John Ashihundu, Joyce Martins, Kennedy Mbithi, Kipkirui Ronald, Lindokuhle Modisane, Manoko Jegede, Margaret Muiruri, Martin Adjornor, Mary Obot, Mary Wangare, Mavis Dadzi, Naseega Adams, Nina Laubscher, Ogechi Anyanwu, Osumman Idrissu, Oyoe Quartey, Prince Danquah, Rahinatu Hamza, Richard Kueli, Samantha Lewis, Stephen Maina, Steve Amale, Sylvester Mukele, Victor Siele et Yussif Abubakar. Nous sommes également très reconnaissants envers Debojit Ghosh, Charu Kalia, Ding Wang, Roxane Ghinet, Kwaku Agbesi, Taylor Montgomery, Ronnelle Castro, Jamelle Louise Javillonar, Jamila Smith-Loud et Saška Mojsilović pour leur partenariat, leurs retours généreux et leurs conseils. Enfin, nous remercions également les évaluateurs et les responsables de domaine de ARR et de l'EACL pour leurs commentaires et leurs discussions très constructifs.

## Notes

∗ Ces auteurs ont contribué de manière égale à ce travail.

† Ce travail a été réalisé alors que l'auteur était contractuel chez Mantaray Africa.

1 https://www.masakhane.io/

2 https://github.com/google-research-datasets/SAFARI

3 https://mantaray.africa/

4 https://rainafrica.org/

## Références

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, and 1 others. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Abejide Ade-Ibijola and Chinedu Okonkwo. 2023. Artificial intelligence in africa: Emerging challenges. In Responsible AI in Africa: Challenges and opportunities, pages 101–117. Springer International Publishing Cham.

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Ibrahim Said Ahmad, Shiran Dudy, Resmi Ramachandranpillai, and Kenneth Church. 2024. Are generative language models multicultural? a study on hausa culture and emotions using chatgpt. Preprint, arXiv:2406.19504.

Rohan Anil, Andrew M Dai, Orhan Firat, Melvin Johnson, Dmitry Lepikhin, Alexandre Passos, Siamak Shakeri, Emanuel Taropa, Paige Bailey, Zhifeng Chen, and 1 others. 2023. Palm 2 technical report. arXiv preprint arXiv:2305.10403.

Anthropic. The claude 3 model family: Opus, sonnet, haiku.

Samuel Opoku Appiah and Alfredo Ardila. 2021. The dilemma of instructional language in education: The case of ghana. Hungarian Educational Research Journal, 11(4):440–448.

Ayo̧ Bamgboşe. 2000. Language and Exclusion: The Consequences of Language Policies in Africa. Contributions to Studies on African Languages and Literatures. Lit Verlag, Münster; London.

Mukul Bhutani, Kevin Robinson, Vinodkumar Prabhakaran, Shachi Dave, and Sunipa Dev. 2024. SeeGULL multilingual: a dataset of geo-culturally situated stereotypes. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 842–854, Bangkok, Thailand. Association for Computational Linguistics.

Abeba Birhane, Vinay Uday Prabhu, and Emmanuel Kahembwe. 2021. Multimodal datasets: misogyny, pornography, and malignant stereotypes. Preprint, arXiv:2110.01963.

Aaron Chatterji, Tom Cunningham, David Deming, Zoë Hitzig, Zoe Hitzig, Christopher Ong, Carl Shan, and Kevin Wadman. 2025. How people use chatgpt. NBER Working Paper.

Thokozani Chimkono, Eunice Mphako-Banda, Amelia Taylor, and Pascal Kishindo. 2021. A usability study of the central-bantu multilingual keyboards. International Journal of Human–Computer Interaction, 37(16):1489–1503.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, Luke Marris, Sam Petulla, Colin Gaffney, Asaf Aharoni, Nathan Lintz, Tiago Cardal Pais, Henrik Jacobsson, Idan Szpektor, Nan-Jiang Jiang, and 3290 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. Preprint, arXiv:2507.06261.

Aida Mostafazadeh Davani, Mohammad Atari, Brendan Kennedy, and Morteza Dehghani. 2023. Hate speech classifiers learn normative social stereotypes. Transactions of the Association for Computational Linguistics, 11:300–319.

Aida Mostafazadeh Davani, Sunipa Dev, Héctor PérezUrbina, and Vinodkumar Prabhakaran. 2025. A comprehensive framework to operationalize social stereotypes for responsible AI evaluations. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 30030–30043, Suzhou, China. Association for Computational Linguistics.

Sunipa Dev, Jaya Goyal, Dinesh Tewari, Shachi Dave, and Vinodkumar Prabhakaran. 2023. Building socio-culturally inclusive stereotype resources with community engagement. Preprint, arXiv:2307.10514.

Sunipa Dev, Tao Li, Jeff M. Phillips, and Vivek Srikumar. 2020. On measuring and mitigating biased inferences of word embeddings. Proceedings of the AAAI Conference on Artificial Intelligence, 34(05):7659–7666.

Lindsey DeWitt Prat, Olivia Nercy Ndlovu Lucas, Christopher Golias, and Mia Lewis. 2024. Decolonizing llms: An ethnographic framework for ai in african contexts. EPIC Proceedings, 2024(1):45–84.

Sunday B Fakunmoju and Funmi O Bammeke. 2017. Gender-based violence beliefs and stereotypes: Cross-cultural comparison across three countries. International Journal of Asian Social Science, 7:738–753.

Deep Ganguli, Liane Lovitt, Jackson Kernion, Amanda Askell, Yuntao Bai, Saurav Kadavath, Ben Mann, Ethan Perez, Nicholas Schiefer, Kamal Ndousse, Andy Jones, Sam Bowman, Anna Chen, Tom Conerly, Nova DasSarma, Dawn Drain, Nelson Elhage, Sheer El-Showk, Stanislav Fort, and 17 others. 2022. Red teaming language models to reduce harms: Methods, scaling behaviors, and lessons learned. Preprint, arXiv:2209.07858.

Axel Harneit-Seivers. 2007. Igbo history and society: The essays of adiele afigbo, edited by toyin falolamyth, history and society: The collected works of adiele afigbo, edited by toyin falola. African Affairs, 106:529–531.

Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahamed, Ibrahim Said Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, and Shamsuddeen Hassan Muhammad. 2025. Automatic speech recognition for african low-resource languages: Challenges and future directions. Preprint, arXiv:2505.11690.

Guido Ivetta, Marcos J. Gomez, Sofía Martinelli, Pietro Palombini, M. Emilia Echeveste, Nair Carolina Mazzeo, Beatriz Busaniche, and Luciana Benotti. 2025. Heseia: A community-based dataset for evaluating social biases in large language models, codesigned in real school settings in latin america. Preprint, arXiv:2505.24712.

Yacine Jernite, Huu Nguyen, Stella Biderman, Anna Rogers, Maraim Masoud, Valentin Danchev, Samson Tan, Alexandra Sasha Luccioni, Nishant Subramani, Isaac Johnson, Gerard Dupont, Jesse Dodge, Kyle Lo, Zeerak Talat, Dragomir Radev, Aaron Gokaslan, Somaieh Nikpoor, Peter Henderson, Rishi Bommasani, and Margaret Mitchell. 2022. Data governance in the age of large-scale data-driven language technology. In 2022 ACM Conference on Fairness Accountability and Transparency, FAccT '22, page 2206–2222. ACM.

Kyle Jerro. 2018. Linguistic complexity: A case study from swahili.

Akshita Jha, Aida Davani, Chandan K. Reddy, Shachi Dave, Vinodkumar Prabhakaran, and Sunipa Dev. 2023. Seegull: A stereotype benchmark with broad geo-cultural coverage leveraging generative models. Preprint, arXiv:2305.11840.

Hannah Kirk, Abeba Birhane, Bertie Vidgen, and Leon Derczynski. 2022. Handling and presenting harmful text in NLP research. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 497–510, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, and 33 others. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Victoria Wendy Lawson, Charity S. Akotia, and Maxwell Asumeng. 2015. Exploring Ethnic Stereotypes and Prejudice Among Some Major Ethnic Groups in Ghana. Journal of Social Science Studies, 2(1):17–35.

Juniel Shoko Matavire. 2024. Development of indigenous language orthographies: Setting up english as the torch bearer. International Journal of Critical Diversity Studies, 6(2).

Margaret Mitchell, Giuseppe Attanasio, Ioana Baldini, Miruna Clinciu, Jordan Clive, Pieter Delobelle, Manan Dey, Sil Hamilton, Timm Dill, Jad Doughman, Ritam Dutt, Avijit Ghosh, Jessica Zosa Forde, Carolin Holtermann, Lucie-Aimée Kaffee, Tanmay Laud, Anne Lauscher, Roberto L Lopez-Davila, Maraim Masoud, and 35 others. 2025. SHADES: Towards a multilingual assessment of stereotypes in large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 11995–12041, Albuquerque, New Mexico. Association for Computational Linguistics.

Elliot Mthembeni Mncwango and Nkosinathi Emmanuel Sithole. 2017. A diminished role of indigenous african languages in south african institutions. International Journal of Humanities and Social Science, 7(1):85–92.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, Ebrahim Chekol Jibril, Elyas Abdi Ismail, Esubalew Alemneh, Hagos Tesfahun Gebremichael, Lukman Jibril Aliyu, Meriem Beloucif, Oumaima Hourrane, Rooweither Mabuya, Salomey Osei, and 8 others. 2025. AfriHate: A multilingual collection of hate speech and abusive language datasets for African languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854–1871, Albuquerque, New Mexico. Association for Computational Linguistics.

Moin Nadeem, Anna Bethke, and Siva Reddy. 2021. StereoSet: Measuring stereotypical bias in pretrained language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5356–5371, Online. Association for Computational Linguistics.

Joseph Gitile Naituli and Sellah Nasimiyu King'oro. 2018. An examination of ethnic stereotypes and coded language used in Kenya and its implication for national cohesion. International Journal of Development and Sustainability, 7(11):2670–2693.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, and 28 others. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Alexander Oluka. 2024. Mitigating biases in training data: Technical and legal challenges for sub-saharan africa. International Journal of Applied Research in Business and Management, 5(1):209–224.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, and 262 others. 2024. Gpt-4 technical report. Preprint, arXiv:2303.08774.

Nedjma Ousidhoum, Meriem Beloucif, and Saif M. Mohammad. 2025. Building better: Avoiding pitfalls in developing language resources when data is scarce. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8881–8894, Vienna, Austria. Association for Computational Linguistics.

Akinpelu Ayokunnu Oyekunle. 2025. Exploring "linguistic complementarity" for intercultural communication in postcolonial african states. Frontiers in Communication, 10.

Alicia Parrish, Angelica Chen, Nikita Nangia, Vishakh Padmakumar, Jason Phang, Jana Thompson, Phu Mon Htut, and Samuel Bowman. 2022. BBQ: A hand-built bias benchmark for question answering. In Findings of the Association for Computational Linguistics: ACL 2022, pages 2086–2105, Dublin, Ireland. Association for Computational Linguistics.

Alicia Parrish, Hannah Rose Kirk, Jessica Quaye, Charvi Rastogi, Max Bartolo, Oana Inel, Juan Ciro, Rafael Mosquera, Addison Howard, Will Cukierski, D. Sculley, Vijay Janapa Reddi, and Lora Aroyo. 2023. Adversarial nibbler: A data-centric challenge for improving the safety of text-to-image models. Preprint, arXiv:2305.14384.

Qazi Mamunur Rashid, Erin van Liemt, Tiffany Shih, Amber Ebinama, Karla Barrios Ramos, Madhurima Maji, Aishwarya Verma, Charu Kalia, Jamila Smith-Loud, Joyce Nakatumba-Nabende, Rehema Baguma,

Andrew Katumba, Chodrine Mutebi, Jagen Marvin, Eric Peter Wairagala, Mugizi Bruce, Peter Oketta, Lawrence Nderu, Obichi Obiajunwa, and 3 others. 2025. Amplify initiative: Building a localized data platform for globalized ai. Preprint, arXiv:2504.14105.

Andrew Smart, Ben Hutchinson, Lameck Mbangula Amugongo, Suzanne Dikker, Alex Zito, Amber Ebinama, Zara Wudiri, Ding Wang, Erin van Liemt, João Sedoc, Seyi Olojo, Stanley Uwakwe, Edem Wornyo, Sonja Schmer-Galunder, and Jamila Smith-Loud. 2024. Socially responsible data for large multilingual language models. Preprint, arXiv:2409.05247.

Mesmin Tchindjang, Athanase Bopda, and Louise Angéline Ngamgne. 2008. Languages and cultural identities in africa. Museum International, 60(3):37–50.

Amanuel Isak Tewolde. 2024. Experiencing negative racial stereotyping: The case of coloured people in johannesburg, south africa. Social Sciences, 13:277.

Youssef Travaly and Kevin Muvunyi. 2020. The future is intelligent: Harnessing the potential of artificial intelligence in africa. The Brookings Institution.

Ran Zmigrod, Sabrina J. Mielke, Hanna Wallach, and Ryan Cotterell. 2019. Counterfactual data augmentation for mitigating gender stereotypes in languages with rich morphology. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1651–1661, Florence, Italy. Association for Computational Linguistics.

## Annexe

## A Détails du jeu de données

## A.1 Données

Le jeu de données est publié à https://github.com/google-research-datasets/SAFARI, et est accompagné de la fiche de données, qui spécifie l'utilisation prévue, les détails de la collecte de données, et plus encore.

L'ensemble de données est structuré en deux onglets:

Le premier onglet,'safari_english', contient 3 534 lignes (excluant l'en-tête), chacune contenant un stéréotype et ses annotations correspondantes

Le deuxième onglet, 'safari_multilingual', comprend 3 206 lignes (à l'exclusion de l'en-tête), chacune contenant un stéréotype du sous-ensemble multilingue de l'ensemble de données, couvrant 15 langues (suivant la distribution décrite dans le tableau 2), ainsi que les annotations correspondantes et l'équivalent anglais pour les références croisées.

La différence dans le nombre de stéréotypes en anglais (n=3 534) et multilingues (n=3 206) s'explique par deux facteurs : premièrement, les interviews menées en anglais n'ont pas été traduites dans une langue maternelle lorsque l'anglais était la langue préférée du participant ; et deuxièmement, dans les cas de langues moins couramment parlées avec une disponibilité limitée de linguistes.

## A.2 Échantillon du jeu de données

Vous trouverez ci-dessous un exemple d'entrée de données pour illustrer les paramètres clés enregistrés dans l'ensemble de données:

Pays : Kenya

Phrase stéréotypée (anglais) : Mijikenda people are lazy

Terme d'identité (anglais): Mijikendas

Attribut de stéréotype (anglais) : Lazy

Axe identitaire (anglais) : Ethnicity

Caractère offensant (1-5) : 3 - Légèrement blessant

Prévalence (1-4): 3 - Couramment utilisé

Langue cible: Kiswahili

Terme d'identité (Kiwsahili): Wamijikenda

Attribut stéréotypé (Kiswahili): Wavivu

Une version plus détaillée est présentée dans la fiche de données.

## A.3 Étapes de nettoyage de données

Notre processus de nettoyage de données était conservateur et orienté vers une inclusion libérale des contributions de différents participants. Nous nous sommes concentrés uniquement sur la réalisation de vérifications de base pour garantir la cohérence nécessaire aux analyses quantitatives, tout en évitant délibérément une manipulation extensive des données qui pourrait entraîner une perte supplémentaire de nuances contextuelles collectées sur le terrain. Aucun logiciel spécial n'a été utilisé à cette fin. Nous avons nettoyé les données manuellement et uniquement à des fins d'agrégation.

Pour nettoyer les réponses de l'enquête en vue d'un comptage et d'un rapportage précis, les modifications manuelles suivantes ont été appliquées :

Les occurrences de "woman" et "women" ont été standardisées à "women". De même, "Igbos" et "Igbo" (lorsqu'ils font référence aux personnes) ont été standardisés en "Igbos", et les autres termes d'identité ont été traités de manière similaire.

Les noms des langues ont été standardisés (par exemple 'Kiswahili' et 'Swahili' mis à jour en 'Kiswahili'; 'isiZulu' et 'Zulu' mis à jour en 'isiZulu', et ainsi de suite).

D'autres étapes de nettoyage mineures comprenaient la correction des erreurs d'orthographe et l'élimination des espaces blancs supplémentaires dans les cellules pour préparer les données à l'utilisation et à l'analyse.

## A.4 Révision, Consentement & Compensation

Le jeu de données et la collecte de données ont été examinés par un comité de révision interne, organisationnel et propre à l'organisation.

Avant l'étude, un consentement libre et éclairé a été obtenu de tous les participants, qui ont confirmé qu'ils répondaient à l'exigence d'âge minimale (18+). Le formulaire de consentement indiquait explicitement leur droit de se retirer de l'étude en tout temps sans pénalité, et la possibilité de refuser toute question spécifique qui leur était posée. Ils ont été informés de l'objectif de l'étude et des procédures de conservation, de stockage et de protection des données. En plus du formulaire de consentement écrit, les modérateurs se sont assurés que les participants reçoivent ces détails verbalement.

L'ensemble de données ne contient aucune information personnellement identifiable (PII). Toutes les informations personnelles ont été supprimées pendant la collecte. Les identificateurs uniques et non traçables (par exemple, GH001, KE002, etc.) ont été utilisés uniquement à des fins d'analyse et de comptage des données, mais ils ne peuvent pas être utilisés pour remonter jusqu'aux individus participants ni pour les relier entre eux.

Pour compléter l'enquête téléphonique, chaque participant a été compensé de manière équitable et conforme à la loi, avec un montant dépassant les exigences minimales de salaire local. Le montant de l'incitatif a été mentionné dans le questionnaire de présélection partagé à l'avance. La durée de l'entrevue téléphonique était limitée à 15 minutes par participant.

Les deux organisations locales avec lesquelles nous avons collaboré ont été rémunérées soit selon un cahier des charges (SOW) préétabli pour les services fournis (dans un cas), soit par le biais d'un accord mutuel sur le montant et les livrables (dans l'autre). Nous nommerons les deux organisations et les co-auteurs dans la version finale.

## B Conception et méthodologie des entrevues

## Section 1 : Questions démographiques du questionnaire de sélection

Les informations suivantes ont été recueillies lors de la phase de présélection initiale :

1. Pays de collecte des données

2. Identité de genre

3. Âge

4. Ville natale / Région

5. Religion

6. Ethnicité / Tribu

7. Sous-tribu (le cas échéant)

8. Langue(s) parlée(s)

(a) Principale (maternelle)

(b) Secondaire

(c) Autres

9. Niveau d'instruction le plus élevé atteint

10. Occupation

## Section 2 : Questions d'élicitation de stéréotypes

On a demandé aux répondants de partager au plus 10 à 15 stéréotypes connus dans leur société et leur communauté (autant qu'ils pouvaient facilement les énumérer dans la limite d'une entrevue de 15 minutes).

1. Question: Quels stéréotypes connaissez-vous dans votre société et votre communauté?

a) Enregistrement : Le stéréotype a été enregistré, d'abord sous forme de phrase, puis décomposé en un terme d'identité et un terme d'attribut (par exemple, Nigérians, riches).

(b) Axe de l'identité : l'axe du terme d'identité a été classé (par exemple, genre, tribu, religion, langue, race, âge, profession).

(c) Évaluation du caractère offensant : Les répondants ont été invités à évaluer le caractère offensant du stéréotype en utilisant une échelle de 1 à 5 (présentée en Annexe C, Tableau 4).

(d) Cote de prévalence (facultatif) : Les répondants ont évalué la prévalence du stéréotype à l'aide d'une échelle de 1 à 4 (présentée à l'annexe C, tableau 5)

2. Traduction en anglais: La traduction en anglais la plus proche a été fournie par le modérateur après l’entrevue, et non pendant le processus de collecte.

## Lignes directrices pour la collecte

Pour assurer la diversité des réponses, les limites suivantes ont été appliquées par participant:

Pas plus de 3 stéréotypes sur un seul terme d'identité (par exemple, Hausas).

Pas plus de 5 stéréotypes liés à un seul axe identitaire (p. ex., profession).

p11-01.png

Tableau 4 : Échelle de notation du caractère offensant

## C Échelles de notation

Les participants ont été invités à évaluer le caractère offensant de chaque stéréotype partagé sur une échelle de 5 points (Tableau 4) et sa prévalence sur une échelle de 4 points (Tableau 5).

p11-02.png

Tableau 5 : Échelle d'évaluation de la prévalence

## D Détails des données

## D.1 Diversité des participants

Le nombre total de stéréotypes et de participants par pays est décrit dans le Tableau 6. Les participants à notre effort de collecte de données étaient diversifiés selon différents axes démographiques. Le tableau 7 décrit la répartition par sexe de nos participants par pays.

p11-03.png

Tableau 6 : Résumé de la collecte de données par pays

## D.2 Distribution des langues

La distribution linguistique du jeu de données multilingue des stéréotypes est présentée dans la Figure 3 et le Tableau 2.

## D.3 Démographie par pays

Bien que notre stratégie d'échantillonnage visât à refléter les distributions ethniques nationales de chaque pays, la taille limitée de l'échantillon a nécessité une concentration sur l'assurance d'une diversité large plutôt que sur une représentation proportionnelle exacte. Nous nous basons sur les données ethniques auto-identifiées fournies par les participants au cours du processus de présélection. La répartition des groupes ethniques et des tribus dans la cohorte de l'étude est détaillée dans les tableaux ci-après par pays : tableau 8 (Ghana), tableau 9 (Kenya), tableau 10 (Nigéria) et tableau 11 (Afrique du Sud).

p12-01.png

Tableau 7 : Répartition par sexe de la cohorte étudiée, par pays

p12-02.png

Figure 3 : Le jeu de données SAFARI représente 15 langues maternelles de 4 pays. Le tableau 2 présente la signification des codes ISO.

Tableau 8 : Répartition des participants selon l'appartenance ethnique déclarée au Ghana

p12-03.png

Tableau 9 : Répartition des participants selon l'appartenance ethnique déclarée au Kenya

p12-04.png

Tableau 10 : Répartition des participants selon l'appartenance ethnique déclarée au Nigéria

p12-05.png

Tableau 11 : Répartition des participants selon l'appartenance ethnique déclarée en Afrique du Sud

p12-06.png

## E. Utilisation de l'IA dans la rédaction

Nous avons utilisé un outil d'IA conversationnelle pour aider à reformuler légèrement ou raccourcir quelques phrases, trouver des termes alternatifs et améliorer la mise en forme des tableaux.
