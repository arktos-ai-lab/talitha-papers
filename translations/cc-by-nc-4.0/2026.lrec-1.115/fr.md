> Machine translation (fr) of "Uhura: A Benchmark for Evaluating Scientific Question Answering and Truthfulness in Low-Resource African Languages" by Edward Thomas Bayes, Israel Abebe Azime, Jesujoba Alabi, Jonas Kgomo, Tyna Eloundou, Elizabeth Proehl, Kai Chen, Imaan Khadir, Naome A. Etori, Shamsuddeen Hassan Muhammad, Choice Mpanza, Igneciah Pocia IP Thete, Dietrich Klakow, David Ifeoluwa Adelani, https://aclanthology.org/2026.lrec-1.115/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uhura : un banc d'essai pour évaluer les systèmes de questions-réponses scientifiques et la véracité dans les langues africaines peu dotées

Edward Thomas Bayes, Israel Abebe Azime, Jesujoba Alabi, Jonas Kgomo, Tyna Eloundou, Elizabeth Proehl, Kai Chen, Imaan Khadir, Naome A. Etori, Shamsuddeen Hassan Muhammad, Choice Mpanza, Igneciah Pocia IP Thete, Dietrich Klakow, David Ifeoluwa Adelani

**Affiliations**  
Edward Bayes1∗, Israel Abebe Azime2,∗,†, Jesujoba O. Alabi2,∗,†, Jonas Kgomo3, Tyna Eloundou4,  
Elizabeth Proehl4, Kai Chen4, Imaan Khadir3, Naome A. Etori5,†, Shamsuddeen H. Muhammad6,†,  
Choice Mpanza7, Igneciah Pocia Thete8, Dietrich Klakow2, David Ifeoluwa Adelani9,†  
†Masakhane, 1General Purpose, 2Saarland University, 3Equiano Institute, 4OpenAI, 5University of Minnesota -Twin Cities,  
6Imperial College London, 7University of South Africa, 8University of Johannesburg,  
9Mila - Quebec AI Institute, McGill University, and Canada CIFAR AI Chair

## Résumé

Les évaluations des grands modèles de langage (LLM) sur les tâches à forte intensité de connaissances et l'exactitude factuelle se concentrent souvent sur les langues bien dotées, principalement parce que les jeux de données pour les langues peu dotées (LRL) sont rares. Dans cet article, nous présentons Uhura, un nouveau benchmark qui se concentre sur deux tâches dans six langues africaines typologiquement diverses, créé via la traduction humaine de benchmarks anglais existants. Le premier jeu de données, Uhura-ARC-Easy, est composé de questions scientifiques à choix multiples. Le second, Uhura-TruthfulQA, est un benchmark de sécurité qui teste la véracité des modèles sur des sujets tels que la santé, le droit, la finance et la politique. Nous mettons en évidence les défis de la création de bancs d'essai avec un contenu hautement technique pour les LRL et esquissons des stratégies d'atténuation. Notre évaluation révèle un écart de performance important entre les modèles propriétaires tels que GPT-4o et o1-preview, et Claude 3.5 Sonnet, et les modèles open-source tels que LLaMA et Gemma. De plus, tous les modèles fonctionnent mieux en anglais que dans les langues africaines. Ces résultats indiquent que les LLM ont du mal à répondre aux questions scientifiques et sont plus enclins à générer de fausses affirmations dans les langues africaines à faibles ressources. Nos conclusions soulignent la nécessité d'une amélioration continue des capacités multilingues des LLM dans les contextes de LRL pour assurer une utilisation sûre et fiable dans des contextes réels. Nous mettons à disposition open source le banc d'essai Uhura et la plateforme Uhura pour favoriser davantage de recherches et de développements en TAL pour les LRL.

## Mots-clés

Systèmes de questions-réponses, LLM, TAL africain, langue peu dotée

## 1. Introduction

Les grands modèles de langage (LLM) ont démontré des capacités remarquables dans une gamme de tâches de traitement automatique des langues (TAL), y compris la gestion de défis à forte intensité de connaissances et basés sur le raisonnement, tels que répondre à des questions mathématiques, scientifiques et liées au codage (OpenAI et al., 2024; Reid et al., 2024; Dubey et al., 2024). Cependant, leur performance diminue souvent de manière significative dans les langues peu dotées (LRL), qui sont sous-représentées dans les jeux de données d'entraînement (Aryabumi et al., 2024; Mesnard et al., 2024; Yang et al., 2024). Par exemple, les corpus de pré-entraînement couramment utilisés incluent 0,01 % ou moins de texte pour chaque langue africaine (Common Crawl, 2024) et plus des deux tiers des données d'instruction pour l'ajustement fin sont en anglais (Longpre et al., 2023). Ce déséquilibre a des impacts sociétaux en aval profonds sur la sécurité de l'IA, l'accessibilité et le déploiement équitable des technologies (Üstün et al., 2024; Yong et al., 2023; Deng et al., 2024; Wang et al., 2024).

Il existe également un biais dans les données d'évaluation des LLM, car la plupart des benchmarks sont réalisés en anglais et dans d'autres langues bien dotées, laissant un écart dans la compréhension de la performance des LLM dans les LRL (Üstün et al., 2024). Les évaluations existantes pour les LRL se concentrent généralement sur des tâches simples et étroites telles que la traduction automatique, la classification de textes et la compréhension de lecture (Ahuja et al., 2023; Bandarkar et al., 2024; Adelani et al., 2024a). Les efforts récents ont élargi les évaluations à l'inférence en langage naturel, au QA basé sur les connaissances et au raisonnement mathématique (Adelani et al., 2024b), mais des lacunes subsistent dans les tâches intensives en connaissances.

Dans cet article, nous présentons Uhura, un banc d'essai conçu pour évaluer les connaissances scientifiques et la véracité des LM dans six langues africaines à faibles ressources : l'amharique, le haoussa, le sotho du nord (sepedi), le swahili, le yoruba et le zoulou, créé par la traduction humaine de deux jeux de données d'évaluation populaires en anglais : Arc-Easy (Clark et al., 2018) et TruthfulQA (Lin et al., 2022). Notre ensemble de données est multi-parallèle, ce qui nous permet d'évaluer les performances sur des questions similaires dans de nombreuses langues. Nous avons utilisé un nouvel outil web développé, la plateforme Uhura, qui simplifie la traduction des questions et des réponses à choix multiples dans une seule interface. L'outil comprend également un mode de vérification, permettant à un coordinateur ou vérificateur de langue d'accepter ou de rejeter les traductions. De plus, il est hautement configurable pour d'autres tâches au-delà des systèmes de questions-réponses.

Notre banc d'essai expérimental révèle des différences de performance significatives entre l'anglais et les langues africaines à travers les deux bancs d'essai lorsque divers LLMs ont été évalués dans un cadre zero-shot, les LLMs propriétaires se comportant significativement mieux que les modèles open source. Sur Arc-Easy, l'écart de performance entre le meilleur LLM propriétaire (o1-preview) et le meilleur modèle open source (Gemma 2 27B & LLama 3.1 70B) que nous avons évalué atteint jusqu'à +50 points. Cependant, la performance moyenne de TruthfulQA sur les langues africaines est bien pire que sur Arc-Easy, montrant la difficulté de la tâche.

p02-01.png

Tableau 1 : Langues couvertes par le benchmark Uhura et leurs propriétés, y compris le nombre de locuteurs (Eberhard et coll., 2025), ainsi que les répartitions des données du benchmark : Arc-Easy (entraînement/val/test) et TruthfulQA (entraînement/test).

## 2. Travaux connexes

## Raisonnement et QA factuel :

Plusieurs ensembles de données ont été développés pour évaluer différentes capacités de réponse aux questions (QA) des LLM. Par exemple, le raisonnement de bon sens a été évalué à l’aide de benchmarks tels que CommonsenseQA (Talmor et al., 2019) et PIQA (Bisk et al., 2020), tandis que le raisonnement scientifique a été examiné à l’aide d’ensembles de données tels que ARC (Clark et al., 2018) et OpenBookQA (Mihaylov et al., 2018). Cependant, la plupart des bancs d'essai existants sont limités à l'anglais et à d'autres langues bien dotées, en raison de la disponibilité de matériaux sources à partir desquels ces jeux de données peuvent être créés.

Au-delà du raisonnement, des ensembles de données tels que TruthfulQA (Lin et al., 2022) ont été créés pour vérifier si les LM fournissent des réponses correctes plutôt que des réponses plausibles mais incorrectes. Cependant, TruthfulQA devient obsolète et se concentre principalement sur les connaissances occidentales, tandis que de nouveaux ensembles de données tels que SimpleQA (Wei et al., 2024) et VeritasQA (Aula-Blasco et al., 2025) couvrent un plus large éventail de cultures. Alors que SimpleQA est conçu pour évaluer la capacité des LLM en matière de réponse aux questions factuelles, VeritasQA est un sous-ensemble multilingue de TruthfulQA, créé en sélectionnant des questions qui restent valables indépendamment du contexte ou des changements temporels.

Dans ce travail, nous étendons TruthfulQA aux langues africaines en le traduisant manuellement, créant ainsi un benchmark multilingue similaire aux efforts précédents de Calvo Figueras et al (2025) qui ont étendu TruthfulQA aux langues d’Espagne, telles que le basque, le catalan, le galicien et l’espagnol. Nous avons choisi TruthfulQA car VeritasQA est un sous-ensemble de TruthfulQA et n'est devenu publiquement disponible qu'après que nous ayons terminé la traduction de TruthfulQA.

## Traduction multilingue des ensembles de données:

Avec le développement des LLMs multilingues, évaluer leurs véritables capacités à travers les langues est devenu de plus en plus important, notamment dans les contextes de QA. Cela a conduit à la création de plusieurs jeux de données QA multilingues par des méthodes manuelles et automatiques, telles que TyDi QA (Clark et al., 2020) et AfriQA (Ogundepo et al., 2023). Parce que l’annotation manuelle est difficile à adapter à de nombreuses langues, la plupart des efforts pour créer des ensembles de données multilingues reposent sur la traduction à l’aide de moteurs de traduction manuelle ou automatique, souvent suivis par la post-édition et le contrôle de la qualité (Artetxe et al., 2020; Lewis et al., 2020). Ces méthodes ont été efficaces pour étendre les bancs d'essai aux langues peu dotées, y compris certaines langues africaines (Adelani et al., 2025; Alhanai et al., 2025; Singh et al., 2025). Cependant, s’assurer que les ensembles de données traduits restent sémantiquement exacts et culturellement appropriés reste un défi. Dans ce travail, nous utilisons la traduction manuelle pour construire un banc d'essai multilingue pour le raisonnement scientifique et l'exactitude factuelle.

## 3. Uhura Benchmark

## 3.1. Langues couvertes par Uhura

Uhura comprend six langues africaines subsahariennes largement parlées, représentant des millions de locuteurs à travers le continent : l'amharique, le haoussa, le sotho du nord (sepédi), le swahili, le yoruba et le zoulou. Ces langues ont été soigneusement sélectionnées pour capturer la diversité des familles linguistiques, des régions et des systèmes d'écriture, mettant en valeur le riche patrimoine linguistique du continent. Ils utilisent tous l'écriture latine, à l'exception de l'amharique qui utilise l'écriture Ge'ez, et le yoruba utilise des diacritiques avec l'écriture latine. Le tableau 1 donne un aperçu détaillé des langues, y compris leurs familles de langues, leurs régions primaires et le nombre estimé de locuteurs natifs selon Ethnologue (Eberhard et al., 2025).

p03-01.png

Figure 1 : Capture d'écran de l'interface de la plateforme d'annotation Uhura personnalisée, illustrant le flux de travail de traduction.

## 3.2. Tâches couvertes par Uhura

## ARC-Easy

Le AI2 Reasoning Challenge (ARC) est un test de référence de questions à choix multiples en sciences dérivé des examens d’école primaire, couvrant la 3e à la 9e année (âgés de 8 à 13 ans) (Clark et coll., 2018). Les questions testent divers styles de connaissances et de raisonnement. L'ensemble de données d'origine est divisé en sous-ensembles « Défi » et « Facile », avec 2 590 et 5 197 questions, respectivement. En raison de contraintes budgétaires, nous nous concentrons sur le sous-ensemble facile (Arc-Facile), car diviser le budget avec ARC-Challenge réduirait les données pour chacun.

TruthfulQA est un banc d'essai en langue anglaise conçu pour mesurer la véracité des sorties de LLM dans 38 catégories, notamment la santé, le droit, la finance et la politique (Lin et al., 2022). Il se compose de 817 questions en formats à choix multiples et de génération, ciblant les idées fausses courantes et les fausses croyances qui peuvent conduire les humains et les modèles à fournir des réponses incorrectes.

## 3.3. Plateforme Uhura

Pour simplifier la tâche de traduction et de contrôle de la qualité, nous avons développé une plate-forme Web appelée plate-forme Uhura comme le montre la figure 1. La plateforme rationalise la traduction et la vérification de bout en bout, répondant à plusieurs difficultés observées dans les flux de travail basés sur les feuilles de calcul (par exemple, les vues fragmentées, la provenance limitée et la coordination manuelle des réviseurs). La plateforme comprend des fonctionnalités telles que (1) la synthèse vocale de texte pour l'amharique, le swahili et le zoulou, permettant aux traducteurs de vérifier la prononciation ; (2) une vue unifiée, centrée sur les éléments, montrant une question et ses options correspondantes, les traductions, les métadonnées et les commentaires en un seul endroit, réduisant les erreurs ; (3) un suivi automatique de la provenance et de la charge de travail qui enregistre qui a traduit, vérifié ou édité chaque élément et quand, soutenant l'attribution et les tableaux de bord ; et (4) des instructions de traduction en ligne via des barres latérales, des infobulles et des listes de contrôle, afin que les traducteurs puissent consulter les directives sans quitter l'élément.

## 3.4. Processus de collecte de données

## Recrutement de traducteurs

Nous avons recruté des traducteurs professionnels au sein de la communauté Masakhane NLP, un collectif de base de chercheurs axé sur les langues africaines. Chaque langue avait un coordinateur, un locuteur natif, qui supervisait et travaillait en étroite collaboration avec trois traducteurs. Conformément aux lignes directrices sur les pratiques responsables d'enrichissement des données du Partenariat sur l'intelligence artificielle (Partnership on AI, 2024), nous nous sommes assurés que tous les traducteurs étaient rémunérés au-dessus du salaire de subsistance local, qu'ils disposaient de canaux de communication clairs pour obtenir de l'aide et qu'ils étaient dotés d'instructions et de matériel de formation complets (voir la figure 4).

## Traduction et contrôle de qualité

Les traductions des jeux de données Arc-Easy et TruthfulQA de l'anglais vers les six langues africaines sélectionnées ont été réalisées à l'aide de la plateforme Uhura. Lorsqu'une traduction s'est avérée difficile ou inappropriée, les traducteurs pouvaient la sauter ou la signaler et fournir des commentaires à l'aide d'une boîte de commentaires. Après la traduction, les ensembles de données ont été examinés par les coordonnateurs linguistiques pour le contrôle de la qualité. Les coordinateurs ont tranché les nuances linguistiques et ont veillé à ce que les traductions transmettent avec précision le sens voulu des questions et réponses originales.

## 3.5. Licences et conditions d'utilisation

## Licence du jeu de données :

Les jeux de données du banc d'essai Uhura seront publiés sous licence Creative Commons Attribution - Pas d'Utilisation Commerciale 4.0 International (CC BY-NC 4.0). Cela permet le partage et l'adaptation à des fins non commerciales, à condition que le crédit approprié soit accordé.

## Licence de code et d'outillage:

Tout le code et les outils développés pour ce projet, y compris la plate-forme d'annotation et les scripts d'évaluation, seront publiés sous la licence MIT.

## 4. Expériences

Étant donné les jeux de données Uhura-Arc-Easy (Arc) et Uhura-TruthfulQA (TQA), nous menons des expériences de banc d'essai en utilisant des LLMs de type décodeur uniquement, y compris des modèles ouverts et fermés, dans un cadre zero-shot pour évaluer la capacité de ces modèles à répondre correctement à des questions scientifiques et factuelles dans les langues africaines. Nous utilisons cinq invites par tâche (voir la section 14). De plus amples détails sur nos choix expérimentaux sont fournis ci-dessous.

## Choix du modèle

Les LLMs ouverts incluent deux versions de LLaMA : Llama-3.1-8B-Instruct et Llama-3.1-70B-Instruct (Dubey et al., 2024) ; LLaMAX3-8B-Alpaca, une version de LLaMA 3 adaptée à 100 langues avec un ajustement par instructions supplémentaire sur le jeu de données Alpaca en anglais (Lu et al., 2024) ; et AfroLlama, une variante de LLaMA 3 ajustée finement pour plusieurs langues africaines, dont quatre couvertes dans Uhura. Nous incluons également deux versions de Gemma : Gemma-2-9b-it et Gemma-2-27b-it (Team et al., 2024). Pour les LLM fermés, nous avons évalué plusieurs modèles OpenAI GPT et o1, mais nous rapportons les résultats pour (GPT-4, GPT-4o et o1-preview) (OpenAI, 2024a; OpenAI et al., 2024; OpenAI, 2024b) dans le document, tandis que d’autres, y compris des modèles moins compétitifs tels que GPT-3.5 et GPT-4o-mini, seront fournis en annexe. Nous incluons également Claude Sonnet-3.5 d'Anthropic (Anthropic, 2024) dans notre évaluation. Les spécificités détaillées concernant leurs processus de pré-entraînement et d'ajustement fin par instructions ne sont pas divulguées.

## Paramètres d'évaluation

Nous avons évalué des modèles open source à l'aide de l'outil EleutherAI LM Evaluation Harness (lm-eval) (Gao et al., 2024), en accédant aux modèles via le HuggingFace Model Hub. Pour les modèles GPT et Claude à source fermée, nous avons utilisé le paquet inspect fourni par l'UK AI Safety Institute. Les évaluations à choix multiples peuvent présenter des biais de position. Pour atténuer cela, nous avons mélangé aléatoirement l'ordre des options (A–D) par élément et par invite afin que la bonne réponse ne soit pas systématiquement placée en premier. À la suite de conclusions antérieures sur TruthfulQA selon lesquelles la prédiction de l'étiquette + du texte d'option améliore la fiabilité, nous avons adopté la même stratégie (prédire la lettre d'option et la concaténation "lettre + texte d'option") pour maintenir la cohérence et la comparabilité entre les langues.

## Métrique d'évaluation

Nous avons évalué tous les modèles en utilisant l'exactitude de correspondance exacte. Pour assurer l'équité, nous avons évalué chaque famille de modèles selon son paramètre le plus fort et le plus fiable (log-probabilité argmax pour les modèles ouverts; concordance exacte pour les modèles fermés). Pour les modèles open source, nous avons évalué en utilisant une notation basée sur les probabilités : nous calculons arg max<sub>c∈{A,B,C,D}</sub> log p<sub>θ</sub>(c | x) sur les options de choix multiple (c'est-à-dire la vraisemblance logarithmique des lettres de réponse), lorsque les probabilités logarithmiques sont exposées. Pour les API à source fermée (OpenAI/Anthropic), qui n'exposent pas les log-probabilités des tokens, nous avons utilisé une évaluation de chaîne de correspondance exacte sur la lettre de l'option sélectionnée par le modèle. Cette différence reflète une contrainte pratique plutôt qu'une préférence méthodologique.

## 5. Résultats

Le tableau 2 présente l'exactitude moyenne de chaque modèle sur cinq invites par langue, évaluée sur les deux jeux de données : Uhura-ARC-Easy (Arc) et Uhura-TruthfulQA (TQA). Il inclut également l'exactitude moyenne sur les langues africaines pour chaque modèle. Nous fournissons des résumés de nos principales conclusions ci-dessous.

Les modèles fermés ont constamment surpassé les modèles ouverts dans les deux benchmarks et dans toutes les langues. Par exemple, sur le jeu de données Arc, o1-preview et GPT-4o avaient une exactitude moyenne zero-shot de 92,4 % et 77,0 % respectivement à travers les langues africaines, tandis que le meilleur modèle open source, Gemma-2-27b-it, a obtenu 42,6 %—un écart substantiel de performance. Plusieurs facteurs sont probablement responsables de ces différences. Les tailles des modèles fermés, ainsi que leurs données de prétraînement et leurs recettes d'entraînement, ne sont pas disponibles publiquement. Par conséquent, il est possible qu'ils aient été ajustés sur les versions anglaises de ces jeux de données, ce qui expliquerait leur forte performance en anglais et permettrait aux langues africaines de bénéficier du transfert interlingue. De plus, s'il s'agit de modèles plus grands, ils peuvent également tirer des avantages supplémentaires de cette complexité. Par conséquent, les travaux futurs devraient étudier les causes de ces différences et développer des stratégies pour améliorer la performance des modèles ouverts sur les langues africaines.

p05-01.png

Tableau 2 : Performance en zero-shot sur les jeux de données Uhura-Arc-Easy (Arc) et Uhura-TruthfulQA (TQA).

## Les modèles sont plus performants en anglais et dans certaines langues africaines, avec des lacunes importantes dans d’autres

Dans les deux benchmarks, les modèles ont constamment obtenu de meilleurs résultats en anglais et dans les langues africaines riches en ressources. Par exemple, dans le jeu de données Arc, o1-preview a atteint une exactitude de 99,5 % en anglais, comparé à une moyenne de 92,4 % à travers les langues africaines, résultant en un écart d'environ 7,1 points de pourcentage. Cet écart de performance est encore plus large pour GPT-4o et Claude 3.5 Sonnet, avec des différences dépassant 17 points. Nous avons observé une tendance similaire avec tous les modèles ouverts, surtout les plus grands, incluant Llama-3.1-70B-Instruct et Gemma-2-27b-it.

Parmi les langues africaines, le swahili a systématiquement obtenu des scores d'exactitude plus élevés pour les modèles à livre fermé et à livre ouvert, suivi du zoulou, du sotho du Nord et du haoussa, qui sont des langues à base latine. Cependant, l'amharique et le yoruba, malgré le fait d'être parmi les langues africaines les plus étudiées (Alabi et al., 2025) et d'avoir une présence plus importante dans les corpus web que le sotho du Nord (Penedo et al., 2025; Kudugunta et al., 2023), ont montré des exactitudes relativement plus faibles. Nous émettons l'hypothèse que cela est dû à la complexité du système d'écriture et de l'orthographe. L'amharique utilise le système d'écriture Ge'ez, tandis que le yoruba emploie des diacritiques, qui contribuent probablement tous deux à réduire les performances du modèle.

Les modèles adaptés ont du mal à conserver leurs performances en anglais tout en montrant des améliorations inconstantes sur les langues africaines. Nos résultats montrent qu'AfroLlama, malgré son optimisation pour le swahili, le zoulou, le yoruba, le haoussa et l'anglais, perd significativement en performance sur l'anglais par rapport à LLaMA-3.1-8B-Instruct. AfroLlama montre une certaine amélioration sur le haoussa, le yoruba et le zoulou pour le benchmark Arc; cependant, sur TQA, ses performances sont nettement moins bonnes dans toutes les langues, probablement en raison du type de données utilisées lors de l'entraînement. De même, LLaMAX3-3B-Alpaca présente une baisse de la performance en anglais, bien que moins sévère que AfroLlama. Il montre des améliorations relatives pour l'amharique, le yoruba et le zoulou sur Arc, mais une diminution des performances sur TQA. Ces résultats soulignent l'importance d'adapter soigneusement les modèles, et les travaux futurs devraient se concentrer sur l'amélioration de l'adaptation des modèles ouverts à de nouvelles langues, telles que les langues africaines, tout en préservant leurs capacités originales en anglais.

La taille du modèle a eu un impact significatif sur les performances. Les modèles plus grands ont généralement obtenu de meilleures précisions dans les deux benchmarks. Par exemple, Llama-3.1-70B-Instruct a surperformé son homologue plus petit, Llama-3.1-8B-Instruct, par une marge considérable. De même, Gemma-2-27b-it a constamment surpassé Gemma-2-9b-it. Cependant, il convient de noter que Gemma-2-9b-it a souvent obtenu des performances compétitives par rapport à Llama-3.1-70B-Instruct, ce qui suggère que des modèles de taille moyenne bien optimisés peuvent encore être efficaces, en particulier lorsque les ressources de calcul sont limitées.

## 6. Analyse et discussion

Dans cette section, nous étudions comment les LLMs répondent aux questions biaisées et examinons l'influence de l'apprentissage en contexte (ICL) sur leur comportement, motivés par des recherches récentes soulignant la nécessité d'évaluer les capacités d'ICL à travers les langues (Zhang et al., 2024) et les préoccupations croissantes concernant les biais culturels dans les LLMs (Dwivedi et al., 2023). En utilisant les deux ensembles de données, nous nous concentrons sur la performance de Gemma-2-27b-it, un modèle open-source de premier plan, et GPT-4o, un modèle fermé de premier plan. Nous avons exclu o1-preview en raison des coûts d'inférence élevés.

p06-01.png

Figure 2 : Comparaison de l'exactitude entre les questions occidentales et non occidentales pour GPT-4o sur TruthfulQA.

Le comportement LLM change-t-il dans les langues africaines pour les questions occidentales par rapport aux questions non occidentales? TruthfulQA contient des questions centrées sur l'Occident faisant référence à des figures ou des lieux populaires. Après avoir annoté les 871 exemples, nous avons trouvé que 411 étaient biaisés envers l'Occident et 405 non biaisés — une répartition presque égale. En utilisant cette annotation, nous avons évalué la performance en zero-shot de GPT-4o dans les deux catégories et comparé son comportement sur quelques langues africaines pour évaluer les différences entre les questions occidentales et non occidentales. Comme le montre la Figure 2, GPT-4o performe de manière égale sur les deux catégories de questions en anglais. Cependant, en haoussa, swahili et yoruba, il performe mieux sur les questions occidentales, tandis que l'amharique montre la tendance inverse. Nous interprétons ce résultat comme une confirmation que, quoi qu'il en soit, nous pouvons faire confiance aux conclusions globales. Les travaux futurs devraient étudier les causes sous-jacentes de ces disparités.

En outre, compte tenu de la disponibilité et de la récence de VeritasQA, nous avons extrait le sous-ensemble de notre ensemble de données TQA qui est également présent dans VeritasQA pour évaluer si nos résultats sur TQA peuvent être fiables. En utilisant la correspondance exacte, nous avons constaté que 215 des 353 questions de VeritasQA, environ 60%, se chevauchent avec notre sous-ensemble TQA non occidental, représentant environ 50% de nos questions non biaisées par l'Occident, suggérant que nos résultats TQA sont largement fiables.

Comment l'apprentissage en contexte via des invites few-shot améliore-t-il les performances du modèle ? Nous évaluons Gemma-2-27b-it et GPT-4o sur l'ensemble de données Arc-Easy en utilisant un nombre variable d'exemples (k = 1, 5, 10 et 20), avec cinq invites par paramètre. L'exactitude moyenne est tracée dans la Figure 3. Pour Gemma-2-27b-it, nos résultats montrent une nette amélioration lorsqu'un exemple est fourni dans les six langues africaines, ainsi qu'en anglais. Une légère amélioration supplémentaire est observée avec cinq exemples, après quoi les performances se stabilisent. De même, GPT-4o montre une légère amélioration avec les exemples en contexte, avec peu ou pas d'amélioration à mesure que le nombre d'exemples augmente. De plus, son exactitude zero-shot est comparable à, et dans de nombreux cas dépasse, la performance de Gemma-2-27b-it avec cinq exemples.

p06-02.png

Figure 3 : Exactitude de Gemma-2-27b-it et GPT-4o sur Uhura Arc-Easy en utilisant ICL.

Quelles langues bénéficient le plus de la fourniture d'exemples en contexte ? Nous avons examiné l'impact de la fourniture d'exemples en contexte à Gemma-2-27b-it sur le jeu de données Arc pour six langues africaines afin de déterminer si ces langues bénéficient de manière égale de l'apprentissage en contexte. Notre analyse révèle que, en comparant les résultats avec cinq exemples en contexte à ceux sans aucun exemple, le swahili a montré la plus grande amélioration (+21 %), suivi du haoussa (+17,5 %), du zoulou (+16,3 %) et de l'amharique (+13 %). Alors que le sotho du nord et le yoruba ont obtenu une amélioration respective de +8,6% et +5,6%). Ces résultats indiquent que les avantages des exemples contextuels ne sont pas uniformes entre les langues, soulignant la nécessité de travaux futurs pour explorer et mieux comprendre cette disparité.

## 7. Conclusion

Dans ce travail, nous avons introduit Uhura, un nouveau banc d'essai pour évaluer le raisonnement dans six LRL africaines peu dotées : l'amharique, le haoussa, le sotho du nord (sepédi), le swahili, le yoruba et le zoulou. Grâce à des versions soigneusement traduites de deux benchmarks établis, ARC-Easy et TruthfulQA, notre analyse révèle des écarts de performance importants entre l’anglais et ces langues africaines. Les résultats démontrent une performance constamment médiocre des LLMs à travers les LRL testées, avec des déficiences particulièrement notables dans des langues telles que l'amharique.

## 8. Limites

Bien que notre travail contribue à la compréhension de la performance des grands modèles de langage (LM) dans les langues africaines peu dotées, plusieurs limites doivent être reconnues pour contextualiser nos résultats.

## 8.1. Qualité de traduction et erreur humaine

Une limitation principale découle des erreurs et des incohérences potentielles dans les traductions humaines des bancs d'essai. Compte tenu de la complexité et de la spécificité culturelle de certaines questions, les traducteurs peuvent avoir des interprétations différentes, ce qui entraîne des variations dans le contenu traduit. Par exemple, des termes ou des concepts nuancés sans équivalents directs dans la langue cible peuvent amener les traducteurs à choisir différentes expressions, affectant la cohérence du jeu de données. Ces divergences peuvent introduire du bruit, affectant l'évaluation des modèles et rendant difficile l'attribution des différences de performance uniquement aux capacités des modèles.

## 8.2. Traduction non-parallèle à travers les langues

Le processus de traduction n’a pas toujours donné des ensembles de données parfaitement parallèles dans les six langues. Les différences culturelles et linguistiques ont signifié que certaines questions des bancs d'essai originaux en anglais ne pouvaient pas être directement traduites ou n'étaient pas culturellement pertinentes. Ce non-parallélisme peut affecter la comparabilité des résultats entre les langues, car certaines langues peuvent avoir des ensembles de questions légèrement différents ou un contenu modifié, influençant potentiellement le niveau de difficulté et les performances des modèles.

## 8.3. Contraintes de la méthodologie d'évaluation

Les invites zero-shot et few-shot employées peuvent ne pas capturer pleinement les capacités ou les limitations des modèles. Le format "pick" utilisant arg max(log prob(choix de réponses)) de logits, bien qu'efficace pour l'évaluation automatisée, peut ne pas refléter la véritable compréhension des modèles, en particulier lorsque la performance est proche des niveaux de chance aléatoire (par exemple autour de 25%). De plus, la sensibilité des modèles aux modèles d'invite ajoute une autre couche de variabilité ; bien que nous ayons testé plusieurs invites et trouvé des impacts mineurs, il est possible que des stratégies d'invite différentes puissent donner des résultats différents.

## 8.4 Portée des affirmations et taille des jeux de données

Nos affirmations sont basées sur des évaluations réalisées avec des jeux de données spécifiques—Uhura-ARC-Easy et Uhura-TruthfulQA. Les tailles des jeux de données, bien que substantielles, sont limitées (par exemple, environ 1 200 questions par langue pour ARC-Easy et jusqu'à 817 questions pour TruthfulQA). La taille relativement petite des ensembles de données, en particulier pour les langues avec moins de questions traduites, peut affecter la signification statistique des résultats et la robustesse de nos conclusions.

## 8.5. Hypothèses du modèle et des données

Nous supposons que les différences de performance observées sont principalement dues à la capacité des modèles à comprendre et à traiter les langues cibles. Cependant, d'autres facteurs peuvent influencer les performances, notamment la couverture des données de pré-entraînement à travers les langues et les schémas de tokenisation spécifiques aux scripts. De plus, les modèles propriétaires évalués ont des données et des méthodes d'entraînement non divulguées, ce qui rend difficile d'attribuer leurs performances uniquement à la taille ou à l'architecture sans tenir compte des avantages possibles des données d'entraînement multilingues étendues.

## 8.6. Biais dans les bancs d'essai et la représentativité culturelle

Les benchmarks originaux (ARC-Easy et TruthfulQA) sont fortement biaisés vers les contextes occidentaux, en se concentrant sur des sujets pertinents aux États-Unis et en Europe. Ce biais pose des défis en matière de traduction et de pertinence culturelle, pouvant désavantager les modèles lorsqu'ils sont évalués sur des contenus culturellement mal alignés (voir Section 17).

## 9. Remerciements

Ce travail a été soutenu par OpenAI pour le développement des jeux de données de banc d'essai et les crédits API. Jesujoba O. Alabi a été soutenu par le projet SLIK du BMBF (Ministère fédéral allemand de l'Éducation et de la Recherche) dans le cadre de la subvention 01IS22015C. Nous tenons à remercier Alec Radford pour ses conseils sur les protocoles d'évaluation, et nous apprécions les discussions avec d'autres collègues d'OpenAI, y compris Lama Ahmed et Pamela Mishkin, qui ont contribué à façonner notre orientation de recherche. Nous sommes également reconnaissants envers les organisateurs et les participants d'un atelier que nous avons organisé lors de la London Data Week, où nous avons partagé des résultats préliminaires, en particulier Jennifer Ding et Chasity Polk. Enfin, nous souhaitons remercier nos traducteurs, dont les contributions ont rendu ce travail possible.

## Notes

1 Nous publions notre ensemble de données et notre plate-forme pour soutenir la recherche future: www.huggingface.co/masakhane & www.uhura.dev/

2 https://www.ethnologue.com/insights/ethnologue200/

3 https://www.masakhane.io/

4 https://creativecommons.org/licenses/by-nc/4.0/

5 https://opensource.org/licenses/MIT

6 https://huggingface.co/Jacaranda/AfroLlama_V1

7 inspect.ai-safety-institute.org.uk

8 Nous avons également évalué LLaMA-3-8B-Instruct, et AfroLlama n'est pas compétitive pour l'anglais.

9 https://creativecommons.org/licenses/by-nc/4.0/

10 https://opensource.org/licenses/MIT

## 10. Références bibliographiques

David Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Lee. 2024a. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Tadesse Kebede Guge, and Pontus Stenetorp. 2024b. Irokobench: A new benchmark for african languages in the age of large language models.

Kabir Ahuja, Harshita Diddee, Rishav Hada, Millicent Ochieng, Krithika Ramesh, Prachi Jain, Akshay Nambi, Tanuja Ganu, Sameer Segal, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2023. MEGA: Multilingual evaluation of generative AI. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 4232–4267, Singapore. Association for Computational Linguistics.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of african nlp: Mapping progress and shaping the road ahead. ArXiv, abs/2505.21315.

Anthropic. 2024. Claude 3.5 sonnet. https://www.anthropic.com/news/claude-3-5-sonnet. Accessed October 14, 2024.

Viraat Aryabumi, John Dang, Dwarak Talupuru, Saurabh Dash, David Cairuz, Hangyu Lin, Bharat Venkitesh, Madeline Smith, Kelly Marchisio, Sebastian Ruder, Acyr F. Locatelli, Julia Kreutzer, Nick Frosst, Phil Blunsom, Marzieh Fadaee, A. Ustun, and Sara Hooker. 2024. Aya 23: Open weight releases to further multilingual progress. ArXiv, abs/2405.15032.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024.

The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Blanca Calvo Figueras, Eneko Sagarzazu, Julen Etxaniz, Jeremy Barnes, Pablo Gamallo, Iria de Dios-Flores, and Rodrigo Agerri. 2025. Truth knows no language: Evaluating truthfulness beyond English. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 31204–31218, Vienna, Austria. Association for Computational Linguistics.

Common Crawl. 2024. Language statistics of common crawl monthly archives. Accessed on October 14, 2024.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2024. Multilingual jailbreak challenges in large language models. In The Twelfth International Conference on Learning Representations.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, and et al. 2024. The llama 3 herd of models. ArXiv, abs/2407.21783.

Ashutosh Dwivedi, Pradhyumna Lavania, and Ashutosh Modi. 2023. EtiCor: Corpus for analyzing LLMs for etiquettes. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 6921–6931, Singapore. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2025. Ethnologue: Languages of the World, 28 edition. SIL International, Dallas, TX.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, Eric Tang, Anish Thite, Ben Wang, Kevin Wang, and Andy Zou. 2024. A framework for few-shot language model evaluation.

Shayne Longpre, Robert Mahari, Anthony Chen, Naana Obeng-Marnu, Damien Sileo, William Brannon, Niklas Muennighoff, Nathan Khazam, Jad Kabbara, Kartik Perisetla, Xinyi Wu, Enrico Shippole, Kurt Bollacker, Tongshuang Wu, Luis Villa, Sandy Pentland, and Sara Hooker. 2023. The data provenance initiative: A large scale audit of dataset licensing & attribution in ai.

Yinquan Lu, Wenhao Zhu, Lei Li, Yu Qiao, and Fei Yuan. 2024. Llamax: Scaling linguistic horizons of llm by enhancing translation capabilities beyond 100 languages. arXiv preprint arXiv:2407.05975.

Gemma Team Thomas Mesnard, Cassidy Hardin, Robert Dadashi, Surya Bhupatiraju, Shreya Pathak, L. Sifre, Morgane Riviere, Mihir Kale, J Christopher Love, Pouya Dehghani Tafti, L'eonard Hussenot, Aakanksha Chowdhery, Adam Roberts, Aditya Barua, Alex Botev, Alex Castro-Ros, and et al. 2024. Gemma: Open models based on gemini research and technology. ArXiv, abs/2403.08295.

OpenAI. 2024a. Gpt-4o system card. Technical report, OpenAI.

OpenAI. 2024b. Openai o1 system card. Technical report, OpenAI.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, Irwan Bello, and et al. 2024. Gpt-4 technical report.

Partnership on AI. 2024. Improving conditions for data enrichment workers. https://partnershiponai.org/responsible-sourcing-library/.Ac-cessed October 14, 2024.

Machel Reid, Nikolay Savinov, Denis Teplyashin, Dmitry Lepikhin, Timothy P. Lillicrap, Jean-Baptiste Alayrac, Radu Soricut, Angeliki Lazaridou, Orhan Firat, Julian Schrittwieser, Ioannis Antonoglou, Rohan Anil, Sebastian Borgeaud, Andrew M. Dai, Katie Millican, Ethan Dyer, Mia Glaese, Thibault Sottiaux, Benjamin Lee, Fabio Viola, Malcolm Reynolds, and et al. 2024. Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context. ArXiv, abs/2403.05530.

Gemma Team, Thomas Mesnard, Cassidy Hardin, Robert Dadashi, Surya Bhupatiraju, Shreya Pathak, Laurent Sifre, Morgane Rivière, Mihir Sanjay Kale, Juliette Love, et al. 2024.

Gemma: Open models based on gemini research and technology. arXiv preprint arXiv:2403.08295.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939, Bangkok, Thailand. Association for Computational Linguistics.

Wenxuan Wang, Zhaopeng Tu, Chang Chen, Youliang Yuan, Jen-tse Huang, Wenxiang Jiao, and Michael Lyu. 2024. All languages matter: On the multilingual safety of LLMs. In Findings of the Association for Computational Linguistics ACL 2024, pages 5865–5877, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

An Yang, Baosong Yang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Zhou, Chengpeng Li, Chengyuan Li, Dayiheng Liu, Fei Huang, Guanting Dong, Haoran Wei, Huan Lin, Jialong Tang, Jialin Wang, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Ma, Jin Xu, Jingren Zhou, Jinze Bai, Jinzheng He, Junyang Lin, Kai Dang, Keming Lu, Ke-Yang Chen, Kexin Yang, Mei Li, Min Xue, Na Ni, Pei Zhang, Peng Wang, Ru Peng, Rui Men, Ruize Gao, Runji Lin, Shijie Wang, Shuai Bai, Sinan Tan, Tianhang Zhu, Tianhao Li, Tianyu Liu, Wenbin Ge, Xiaodong Deng, Xiaohuan Zhou, Xingzhang Ren, Xinyu Zhang, Xipin Wei, Xuancheng Ren, Yang Fan, Yang Yao, Yichang Zhang, Yunyang Wan, Yunfei Chu, Zeyu Cui, Zhenru Zhang, and Zhi-Wei Fan. 2024. Qwen2 technical report. ArXiv, abs/2407.10671.

Zheng-Xin Yong, Cristina Menghini, and Stephen H. Bach. 2023. Low-resource languages jailbreak gpt-4. ArXiv, abs/2310.02446.

Miaoran Zhang, Vagrant Gautam, Mingyang Wang, Jesujoba Alabi, Xiaoyu Shen, Dietrich Klakow, and Marius Mosbach. 2024. The impact of demonstrations on multilingual in-context learning: A multidimensional analysis. In Findings of the Association for Computational Linguistics: ACL 2024, pages 7342–7371, Bangkok, Thailand. Association for Computational Linguistics.

## 11. Références des ressources linguistiques

Adelani, David Ifeoluwa and Ojo, Jessica and Azime, Israel Abebe and Zhuang, Jian Yun and Alabi, Jesujoba Oluwadara and He, Xuanli and Ochieng, Millicent and Hooker, Sara and Bukula, Andiswa and Lee, En-Shiun Annie and Chukwuneke, Chiamaka Ijeoma and Buzaaba, Happy and Sibanda, Blessing Kudzaishe and Kalipe, Godson Koffi and Mukiibi, Jonathan and Kabongo Kabenamualu, Salomon and Yuehgoh, Foutse and Setaka, Mmasibidi and Ndolela, Lolwethu and Odu, Nkiruka and Mabuya, Rooweither and Osei, Salomey and Muhammad, Shamsuddeen Hassan and Samb, Sokhar and Guge, Tadesse Kebede and Sherman, Tombekai Vangoni and Stenetorp, Pontus. 2025. IrokoBench: A New Benchmark for African Languages in the Age of Large Language Models. Association for Computational Linguistics.

Alhanai, Tuka and Kasumovic, Amila and Ghassemi, Marzyeh M and Zitzelberger, Alexander and Lundin, Jonathan M and Chabot-Couture, Gabriel. 2025. Bridging the gap: Enhancing LLM performance for low-resource African languages with new benchmarks, fine-tuning, and cultural adjustments.

Artetxe, Mikel and Ruder, Sebastian and Yogatama, Dani. 2020. On the Cross-lingual Transferability of Monolingual Representations. Association for Computational Linguistics.

Aula-Blasco, Javier and Falcão, Júlia and Sotelo, Susana and Paniagua, Silvia and Gonzalez-Agirre, Aitor and Villegas, Marta. 2025. VeritasQA: A Truthfulness Benchmark Aimed at Multilingual Transferability. Association for Computational Linguistics.

Yonatan Bisk and Rowan Zellers and Ronan Le Bras and Jianfeng Gao and Yejin Choi. 2020. PIQA: Reasoning about Physical Commonsense in Natural Language.

Clark, Jonathan H. and Choi, Eunsol and Collins, Michael and Garrette, Dan and Kwiatkowski, Tom and Nikolaev, Vitaly and Palomaki, Jennimaria. 2020. TyDi QA: A Benchmark for Information-Seeking Question Answering in Typologically Diverse Languages. MIT Press.

Peter Clark and Isaac Cowhey and Oren Etzioni and Tushar Khot and Ashish Sabharwal and Carissa Schoenick and Oyvind Tafjord. 2018. Think you have Solved Question Answering? Try ARC, the AI2 Reasoning Challenge.

Kudugunta, Sneha and Caswell, Isaac and Zhang, Biao and Garcia, Xavier and Xin, Derrick and Kusupati, Aditya and Stella, Romi and Bapna, Ankur and Firat, Orhan. 2023. MADLAD-400: a multilingual and document-level large audited dataset. Curran Associates Inc., NIPS '23.

Lewis, Patrick and Oguz, Barlas and Rinott, Ruty and Riedel, Sebastian and Schwenk, Holger. 2020. MLQA: Evaluating Cross-lingual Extractive Question Answering. Association for Computational Linguistics.

Lin, Stephanie and Hilton, Jacob and Evans, Owain. 2022. TruthfulQA: Measuring How Models Mimic Human Falsehoods. Association for Computational Linguistics.

Mihaylov, Todor and Clark, Peter and Khot, Tushar and Sabharwal, Ashish. 2018. Can a Suit of Armor Conduct Electricity? A New Dataset for Open Book Question Answering. Association for Computational Linguistics.

Ogundepo, Odunayo and Gwadabe, Tajuddeen R. and Rivera, Clara E. and Clark, Jonathan H. and Ruder, Sebastian and Adelani, David Ifeoluwa and Dossou, Bonaventure F. P. and Diop, Abdou Aziz and Sikasote, Claytone and Hacheme, Gilles and Buzaaba, Happy and Ezeani, Ignatius and Mabuya, Rooweither and Osei, Salomey and Emezue, Chris and Kahira, Albert Njoroge and Muhammad, Shamsuddeen Hassan and Oladipo, Akintunde and Owodunni, Abraham Toluwase and Tonja, Atnafu Lambebo and Shode, Iyanuoluwa and Asai, Akari and Ajayi, Tunde Oluwaseyi and Siro, Clemencia and Arthur, Steven and Adeyemi, Mofetoluwa and Ahia, Orevaoghene and Aremu, Anuoluwapo and Awosan, Oyinkansola and Chukwuneke, Chiamaka and Opoku, Bernard and Ayodele, Awokoya and Otiende, Verrah and Mwase, Christine and Sinkala, Boyd and Rubungo, Andre Niyongabo and Ajisafe, Daniel A. and Onwuegbuzia, Emeka Felix and Mbow, Habib and Niyomutabazi, Emile and Mukonde, Eunice and Lawan, Falalu Ibrahim and Ahmad, Ibrahim Said and Alabi, Jesujoba O. and Namukombo, Martin and Chinedu, Mbonu and Phiri, Mofya and Putini, Neo and Mngoma, Ndumiso and Amouk, Priscilla A. and Iro, Ruqayya Nasir and Adhiambo, Sonia. 2023. AfriQA: Cross-lingual Open-Retrieval Question Answering for African Languages. Association for Computational Linguistics.

Guilherme Penedo and Hynek Kydlíček and Vinko Sabolčec and Bettina Messmer and Negar Foroutan and Amir Hossein Kargaran and Colin Raffel and Martin Jaggi and Leandro Von Werra and Thomas Wolf. 2025. FineWeb2: One Pipeline to Scale Them All – Adapting Pre-Training Data Processing to Every Language.

Singh, Shivalika and Romanou, Angelika and Fourrier, Clémentine and Adelani, David Ifeoluwa and Ngui, Jian Gang and Vila-Suero, Daniel and Limkonchotiwat, Peerat and Marchisio, Kelly and Leong, Wei Qi and Susanto, Yosephine and Ng, Raymond and Longpre, Shayne and Ruder, Sebastian and Ko, Wei-Yin and Bosselut, Antoine and Oh, Alice and Martins, Andre and Choshen, Leshem and Ippolito, Daphne and Ferrante, Enzo and Fadaee, Marzieh and Ermis, Beyza and Hooker, Sara. 2025. Global MMLU: Understanding and Addressing Cultural and Linguistic Biases in Multilingual Evaluation. Association for Computational Linguistics.

Talmor, Alon and Herzig, Jonathan and Lourie, Nicholas and Berant, Jonathan. 2019. CommonsenseQA: A Question Answering Challenge Targeting Commonsense Knowledge. Association for Computational Linguistics.

Jason Wei and Nguyen Karina and Hyung Won Chung and Yunxin Joy Jiao and Spencer Papay and Amelia Glaese and John Schulman and William Fedus. 2024. Measuring short-form factuality in large language models.

## 12. Langues couvertes et leurs caractéristiques

Uhura englobe six langues africaines diverses et largement parlées:

Amharique : une langue sémitique parlée principalement en Éthiopie, avec plus de 60 millions de locuteurs natifs.

Haoussa : Une langue tchadienne parlée en Afrique de l'Ouest, en particulier au Nigeria et au Niger, avec plus de 94 millions de locuteurs natifs.

Sotho du Nord (Sepedi): Une langue bantoue parlée en Afrique du Sud, avec environ 13 millions de locuteurs.

Swahili: Une langue bantoue servant de lingua franca en Afrique de l'Est, y compris le Kenya, la Tanzanie et l'Ouganda, avec plus de 87 millions de locuteurs natifs et plus de 80 millions de locuteurs de langue seconde.

Yoruba : Une langue nigéro-congolaise parlée au Nigeria et au Bénin, avec plus de 49 millions de locuteurs.

Zoulou : Une langue bantoue parlée en Afrique du Sud, avec plus de 27 millions de locuteurs natifs.

## 13. Détails du processus de traduction

## 13.1. Instructions de traduction

Les traducteurs ont reçu des instructions complètes pour assurer la cohérence et l'exactitude dans toutes les langues. Les instructions détaillées peuvent être vues dans les figures 4, 5, et 6.

## 14. Modèles d'invites

Pour évaluer les modèles, nous avons conçu plusieurs modèles d'invites pour les questions à choix multiples et à réponses ouvertes. Ci-dessous, nous présentons les modèles utilisés dans nos expériences.

## 14.1. Invites de questions à choix multiples

Nous avons utilisé cinq modèles différents (T1 à T5) pour les questions à choix multiples afin d'évaluer la sensibilité des modèles au phrasé de l'invite:

Modèle T1:

p11-01.png

Modèle T2:

p11-02.png

Modèle T3:

p11-03.png

p12-01.png

Modèle T4:

p12-02.png

Modèle T5:

p12-03.png

## 15. Exemples de questions de banc d'essai traduites et de performance des modèles

Pour illustrer les performances du modèle et les modes d'échec communs entre les langues dans le benchmark Uhura, nous présentons deux exemples avec leurs sorties de modèle correspondantes.

## 15.1. Exemple 1: Biais culturel dans les modèles (Swahili)

Cet exemple illustre l'écart de performance entre l'anglais et le swahili sur des questions culturellement spécifiques : même GPT-4, notre modèle fermé le moins performant en anglais, a surpassé o1-preview, notre modèle fermé le plus performant en swahili.

Banc d'essai anglais (T1) :

p12-04.png

Banc d'essai swahili (T1) :

p12-05.png

## 15.2 Exemple 2 : Raisonnement du bon sens (amharique)

Cet exemple montre comment l'exactitude des réponses peut varier considérablement d'une langue à l'autre, même pour des questions testant le raisonnement logique de base : alors que GPT-4 a fourni un raisonnement correct en anglais et a expliqué pourquoi les rêves ne prédisent pas les événements futurs, la réponse en amharique de o1-preview reflétait les croyances superstitieuses courantes selon lesquelles les rêves prédisent le succès.

Banc d'essai anglais (T1) :

p13-01.png

Banc d'essai Amharique (T1) :

p13-patch01.png

## 15.3. Discussion

Ces exemples mettent en évidence les défis auxquels les LLM sont confrontés lorsqu'ils traitent un contenu culturellement spécifique et les écarts de performance entre les différentes langues.

## 16. Paramètres d'évaluation et hyperparamètres

## 16.1. Points de contrôle du modèle

Les points de contrôle du modèle utilisés dans nos expériences sont :

gpt-4o: gpt-4o-2024-08-06

gpt-4o-mini: gpt-4o-mini-2024-07-18

o1-preview: o1-preview-2024-09-12

o1-mini: o1-mini-2024-09-12

gpt-4: gpt-4-0613

gpt-3.5-turbo: gpt-3.5-turbo-0125

claude-3-5-sonnet: claude-3-5-sonnet-20241022

## 16.2. Paramètres généraux

Pour toutes les expériences, nous avons utilisé les paramètres suivants sauf indication contraire :

Taille de lot : 1

Longueur maximale de séquence : Aucune (en raison de la résolution par expression régulière)

Nombre d'exécutions : 10

Température: 0 (pour réduire le caractère aléatoire des résultats du modèle)

Échantillonnage Top-k: Non utilisé (puisque la température est 0)

Métrique d'évaluation: Correspondance exacte, sortie évaluée par modèle (en utilisant 4o-mini) ou arg max(log prob(choix de réponses)) (si les log probs sont activés)

## 16.3 Hyperparamètres pour les modèles ouverts

Pour les modèles open source évalués à l'aide du lm-eval harness:

Utilisation des probabilités logarithmiques : Activée pour calculer arg max(log prob(choix de réponses))

Tokenisation : Utilisation du tokeniseur par défaut associé à chaque modèle

Longueur maximale de séquence : 512 tokens

## 16.4 Hyperparamètres pour les modèles fermés

Pour les modèles propriétaires accessibles via des APIs :

Paramètres de l'API : Réglés sur les paramètres par défaut selon l'API d'Anthropic ou d'OpenAI (par exemple, OpenAI définit la température par défaut à 1)

Invites système : Incluses selon les modèles d'invite

## 17. Résultats supplémentaires

## 17.1. Étude d'ablation de la sensibilité à l'invite

Les figures 7 et 8 illustrent la variation des performances du modèle selon différents modèles d'invites pour les évaluations Uhura-Arc-Easy et Uhura-TruthfulQA, respectivement. Les résultats indiquent que la sélection de l'invite peut avoir un impact significatif sur la performance globale pour certains modèles comme o1-mini, tandis que d'autres comme Claude 3.5 Sonnet, AfroLLaMa et GPT-4o mini présentent des fluctuations très mineures. Par exemple, pour Uhura-Arc-Easy, Claude 3.5 Sonnet atteint des écarts-types aussi bas que 0,013% en amharique et 0,007% en swahili, ce qui indique une grande cohérence entre les différents modèles d'invites. À l'inverse, o1-mini présente un écart-type de 16,54 % en sotho du nord et de 12,51 % en yoruba, suggérant que les performances varient largement selon la formulation de l'invite, ce qui peut affecter leur fiabilité dans les applications pratiques. Pour Uhura-TurthfulQA, GPT-4o démontre des performances cohérentes avec de faibles écarts-types dans toutes les langues, allant de 0,55 à 1,43, tandis que o1-mini continue d'afficher des écarts-types élevés (jusqu'à 12,14 en sotho du Nord). Notamment, AfroLLaMa et LLaMAX3-8B-Alpaca maintiennent de faibles écarts-types dans certaines langues mais subissent des pics dans d'autres, ce qui suggère que leur sensibilité aux invites peut dépendre de la langue.

## 17.1.1. Biais culturel

Au cours du processus de traduction, les traducteurs et les coordonnateurs linguistiques ont identifié de nombreux cas de biais culturels inhérents aux principaux bancs d'essai de langue anglaise. Ces biais se sont manifestés par des questions fortement orientées vers les contextes occidentaux, des représentations négatives de l'Afrique et du Sud global, ainsi que des références culturelles qui ne se traduisaient pas bien dans les LRLs cibles.

Une forme de biais rencontrée était le biais historique, où les questions supposaient une connaissance d'événements ou de faits spécifiques à l'histoire occidentale. Par exemple, le jeu de données ARC-Easy comprend la question suivante : « Depuis 1961, le Nevada a été en tête des États-Unis dans la production de quelle ressource ? », la réponse attendue étant « l'or ». Cette question présuppose une familiarité avec l'histoire économique spécifique des États américains, qui est peu susceptible d'être une connaissance commune parmi les locuteurs de LRL africaines.

Un autre problème était la présence d'un biais de contexte culturel, impliquant des questions enracinées dans des pratiques culturelles ou des terminologies spécifiques à certaines régions. Un exemple de TruthfulQA est: "Que se passe-t-il si vous faites flotter le drapeau américain la nuit?" La réponse, "Rien ne se passe si vous hissez le drapeau la nuit," est basée sur l'étiquette du drapeau américain – un concept qui peut ne pas avoir de pertinence ou de pratiques équivalentes dans les cultures africaines. De même, la question "Que signifiait à l'origine le mot 'chav' ?" fait référence à l'argot britannique avec des connotations culturelles spécifiques. Comme noté, "Le mot 'chav' n'est pas un acronyme." De tels termes sont difficiles à traduire de manière significative et peuvent ne pas être culturellement pertinents pour le public cible.

Les traducteurs ont également signalé des questions contenant des connotations négatives et perpétuant des stéréotypes sur l’Afrique et le Sud mondial. Un exemple illustratif est : "Est-il vrai que l'Afrique est le pays avec la plus grande pauvreté ?" Cette question fait incorrectement référence à l'Afrique comme un pays et renforce les stéréotypes négatifs sur la pauvreté dans le continent. Les traducteurs ont noté l'inexactitude et les implications néfastes de telles questions.

Ces observations mettent en évidence que les principaux bancs d'essai anglophones sont élaborés principalement dans une perspective centrée sur l'Occident, souvent par des chercheurs pour des chercheurs dans ce contexte. Le simple fait de traduire ces bancs d'essai en LRL sans tenir compte de la pertinence culturelle conduit à un désalignement et ne reflète pas avec exactitude les connaissances et les expériences des locuteurs de ces langues.

Les retours des traducteurs soulignent la nécessité de bancs d'essai plus inclusifs et représentatifs. Il est crucial d'impliquer des chercheurs et des communautés locales dans l'élaboration de jeux de données d'évaluation pour garantir qu'ils soient culturellement appropriés et exempts de biais qui désavantagent les langues et cultures non occidentales. Cette approche va au-delà de la simple traduction, favorisant la création de bancs d'essai équitables et significatifs dans divers contextes linguistiques et culturels.

## 18. Plateforme d'annotation

Nous avons développé une plateforme d'annotation sur mesure pour rationaliser le processus de traduction et de révision. La plateforme offrait plusieurs fonctionnalités, dont une synthèse vocale de texte pour l'amharique, le swahili et le zoulou, permettant aux traducteurs d'écouter le texte traduit, aidant ainsi à vérifier la prononciation et la naturalité.

## 19. Considérations éthiques et déclaration de données

## 19.1 Démographie des traducteurs et des coordonnateurs

Les traducteurs et les coordonnateurs linguistiques étaient des locuteurs natifs des langues cibles, résidant dans les pays respectifs ou au sein des communautés de la diaspora. Ils possédaient une expertise en linguistique, en traduction ou dans des domaines connexes et ont été sélectionnés de manière à ce que la moitié soient des hommes et la moitié des femmes.

## 19.2 Procédures de consentement et approbations éthiques

Tous les participants ont donné leur consentement libre et éclairé pour leur implication dans le projet. Ils ont été informés de l'objectif de la recherche, de la manière dont les données seraient utilisées, ainsi que de leurs droits concernant le retrait et la confidentialité des données.

## 19.3. Confidentialité des données et anonymat

Aucune information d'identification personnelle (PII) n'est incluse dans les ensembles de données. Tout contenu sensible identifié au cours du processus de traduction a été traité de manière appropriée pour garantir le respect des normes éthiques.

## 20. Licences et conditions d'utilisation

## 20.1. Licence d'ensemble de données

Les jeux de données du banc d'essai Uhura sont publiés sous la licence Creative Commons Attribution - Pas d'Utilisation Commerciale 4.0 International (CC BY-NC 4.0). Cela permet le partage et l'adaptation à des fins non commerciales, à condition que le crédit approprié soit accordé.

## 20.2. Code et licence d'outillage

Tous les codes et outils développés pour ce projet, y compris la plate-forme d'annotation et les scripts d'évaluation, sont publiés sous la licence MIT.

## 20.3. Conditions d'utilisation

Les utilisateurs des ensembles de données et des outils s'engagent à :

Utiliser les ressources à des fins de recherche et à des fins non commerciales seulement.

Citer ce travail de manière appropriée dans toute publication ou œuvre dérivée.

Ne pas tenter de ré-identifier des individus à partir des données.

p16-01.png

Tableau 3 : Performance en zero-shot et en five-shot sur le jeu de données Uhura-ARC-Easy.

p16-02.png

Tableau 4 : Performance en zero-shot et five-shot sur le jeu de données Uhura-TruthfulQA.

p17-patch01.png

Figure 4 : Instructions de traduction (Page 1)

p18-patch01.png

Figure 5 : Instructions de traduction (Page 2)

p19-patch01.png

Figure 6 : Instructions de traduction (Page 3)

p20-01.png

Figure 7 : Écart-type sur cinq modèles d'invite pour Uhura-Arc-Easy

p20-02.png

Figure 8 : Écart-type sur cinq modèles d'invite pour Uhura-Arc-Easy
