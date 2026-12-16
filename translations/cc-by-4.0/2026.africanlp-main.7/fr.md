> Machine translation (fr) of "Reasoning Beyond Labels: Measuring LLM Sentiment in Low-Resource, Culturally Nuanced Contexts" by Millicent Ochieng, Anja Thieme, Ignatius Ezeani, Risa Ueno, Samuel Maina, Keshet Ronen, Javier González, Jacki O’Neill, https://aclanthology.org/2026.africanlp-main.7/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Raisonnement au-delà des étiquettes : Mesurer le sentiment des LLM dans des contextes peu dotés et culturellement nuancés

Millicent Ochieng, Anja Thieme, Ignatius Ezeani, Risa Ueno, Samuel Maina, Keshet Ronen, Javier González, Jacki O’Neill

**Affiliations**  
Millicent Ochieng1, Anja Thieme1, Ignatius Ezeani2, Risa Ueno1,  
Samuel Maina1, Keshet Ronen3, Javier González1, Jacki O’Neill1  
1Microsoft Research, 2Lancaster University, 3University of Washington

## Résumé

L'analyse de sentiments dans des contextes peu dotés et culturellement nuancés remet en question les approches conventionnelles du TAL qui supposent des étiquettes fixes et des expressions affectives universelles. Nous présentons un cadre de diagnostic qui traite le sentiment comme une construction dépendante du contexte et intégrée culturellement, et évaluons comment les grands modèles de langage (LLM) raisonnent sur le sentiment dans des messages WhatsApp informels et mixtes provenant de groupes de santé des jeunes de Nairobi. En utilisant des données annotées par des humains, des contre-factuels de sentiment inversé, et une évaluation d'explications basée sur des grilles, nous explorons l'interprétabilité, la robustesse et l'alignement des LLMs avec le raisonnement humain. En encadrant notre évaluation à travers une lentille de mesure des sciences sociales, nous opérationnalisons les résultats du LLM comme un instrument pour mesurer le concept abstrait de sentiment. Nos résultats révèlent une variation significative dans la qualité du raisonnement du modèle, les LLM de premier niveau démontrant une plus grande stabilité interprétative, tandis que les modèles à poids ouvert plus petits de notre étude montrent une stabilité réduite en cas d'ambiguïté ou de changements de sentiment. Ce travail souligne la nécessité d'une évaluation de l'IA sensible à la culture, consciente du raisonnement, dans des communications complexes du monde réel.

## 1 Introduction

L'analyse des sentiments est une technique courante de TALN utilisée pour obtenir des informations significatives et des sémantiques à partir de texte (Onyenwe et al., 2020). Elle est souvent confondue avec la détection des émotions (Nandwani et Verma, 2021) ; ou l'exploitation d'opinions comme le sentiment des consommateurs (Burnham, 2024). Au lieu de cela, l'analyse des sentiments détermine principalement la polarité dans l'intention derrière un message écrit, souvent caractérisée comme positive, négative ou neutre (Nandwani et Verma, 2021).

La théorie de l’acte de parole d’Austin (1975) souligne en outre que ce qu’un lecteur comprend d’un message dépend des choix de mots; de leurs significations individuelles; de l’ordre; ainsi que des variations lexicales ou syntaxiques. Combinés, ceux-ci introduisent une ambiguïté importante sur la façon dont les inférences sur un message sont tirées (Corvi et al., 2025). De plus, la théorie de la sémiotique sociale de Halliday (2014) insiste sur le fait que le sentiment n'est pas seulement un phénomène linguistique ; il est également profondément ancré dans les contextes sociaux et culturels, ce qui met en lumière la manière dont les émotions sont transmises et interprétées en fonction des normes et des valeurs culturelles (Zhang, 2024).

Dans cet article, nous reconnaissons que l'interprétation ou la mesure du sentiment peut être difficile, en particulier dans les contextes de communication informels, multilingues, peu dotés et culturellement nuancés. Les expressions d'émotion et d'attitude sont façonnées par les pratiques linguistiques locales, les connaissances culturelles partagées, et le contexte interactionnel (Matsumoto, 1990; Lindquist, 2021; Fang et al., 2022). Dans les communications du monde réel telles que les discussions en ligne des jeunes, les médias sociaux ou les échanges hyperlocaux entre locuteurs multilingues, le langage est fréquemment mélangé, fluide et façonné par le moment, c'est-à-dire influencé par qui parle et qui écoute, le sujet discuté, le ton émotionnel de l'orateur ou les intentions à ce moment-là et le cadre (par exemple, discussion en ligne par rapport à une conversation en personne). Les significations sont négociées, implicites et souvent ambiguës, ce qui rend le sentiment difficile à interpréter, même pour les humains, surtout lorsqu'il est retiré de la plate-forme ou du contexte d'échange d'origine (O'Neill et Martin, 2003). Ces complexités ne compliquent pas seulement la classification, elles remettent en question la mesure même du sentiment. Comme l'ont soutenu Wallach et al. (2025), l'évaluation des modèles de GenAI nécessite de traiter de telles tâches comme un défi de mesure en sciences sociales, où des concepts abstraits et culturellement contestés doivent être systématiquement définis et soigneusement connectés à des indicateurs observables.

Dans notre travail, nous traitons le sentiment non pas comme une étiquette fixe, mais comme une expression d'intention dépendante du contexte. Cela peut être explicite (par exemple, "Je suis tellement en colère en ce moment"), mais plus souvent dans notre ensemble de données, cela apparaît à travers des indices atténués (par exemple, "Tu es toujours en ligne") - subtils, culturellement et contextuellement situés, et ouverts à l'interprétation. Nous définissons l'ambiguïté comme les cas où le sentiment visé n'est pas clair, sous-spécifié, ouvert à de multiples lectures, ou conduit à un désaccord même parmi les annotateurs culturellement parlants et conscients du contexte, non pas parce que le langage est mal compris, mais en raison d'interprétations différentes du ton ou du contexte social (voir le tableau 1).

Nous utilisons la nuance culturelle pour décrire comment les pratiques linguistiques, les expressions religieuses ou affectives, et les connaissances sociales partagées façonnent la manière dont le sentiment est exprimé et perçu. Dans notre ensemble de données, une telle nuance est intégrée : les pratiques de mélange de codes (par exemple, "kama hauko school shindaapo!!") ; les abréviations locales (par exemple, mm pour mimi) ; les messages uniquement en emoji ou enrichis d'emoji via des symboles graphiques (par exemple, " ") ou leur équivalent textuel, l'émoticône (par exemple, ":)") (Liu et al., 2021 ; Yoo et Rayz, 2021) ; l'ironie ; et l'argot spécifique aux jeunes (Sheng). Ces éléments sont souvent combinés pour produire des signaux de sentiment riches, mais difficiles à classer; et ces complexités culturelles sont évidentes dans tout notre ensemble de données (voir le tableau 1 et le tableau 11 de l'annexe).

Jusqu'à présent, l'analyse des sentiments standard traite le sentiment comme un problème de classification fixe avec une seule "vérité de terrain" indépendante du contexte (Mohammad, 2017; Wankhade et al., 2022; Sharma et al., 2024). Des travaux exploratoires récents sur des données similaires multilingues et codées-mélangées de WhatsApp ont examiné la classification des sentiments et le raisonnement qualitatif des LLM (Ochieng et al., 2025), mais sans cadre de diagnostic, tests de robustesse ou analyse orientée vers la mesure. Malgré les avancées des LLMs (Brown et al., 2020; Touvron et al., 2023; Jiang et al., 2023; OpenAI, 2023), l'évaluation des sentiments reste centrée sur les étiquettes, avec des métriques comme l'exactitude et le F1 qui masquent la manière dont les modèles raisonnent et si leurs décisions s'alignent avec l'interprétation humaine.

Nous proposons une approche diagnostique de l'analyse des sentiments qui traite les LLMs non seulement comme des classificateurs, mais comme des outils pour structurer et explorer les sentiments dans les communications complexes et réelles. Inspirée par le cadre de mesure de Wallach et al. (Wallach et al., 2025) qui sépare la conceptualisation du sentiment de son opérationnalisation. Notre objectif est de changer la manière dont le sentiment est mesuré dans les LLMs, en passant de la prédiction de labels fixes à un cadre plus interprétatif et conscient de l'ambiguïté. Nous nous demandons : Comment les LLMs raisonnent-ils sur les sentiments dans les messages réels, ancrés culturellement ?

Pour y parvenir, nous étudions comment les LLM raisonnent sur le sentiment, comment ils expliquent leurs jugements, gèrent l'ambiguïté et font écho aux désaccords humains. Par exemple, alors qu'un classificateur traditionnel pourrait étiqueter "sawa tu " comme neutre, notre cadre fait ressortir la nuance émotionnelle en analysant l'emoji, le ton et le contexte, révélant comment de tels énoncés peuvent signaler une frustration silencieuse ou un retrait. Nous analysons les explications du modèle, les scores de confiance et les surlignages au niveau des tokens indiquant quelles parties du message ont influencé le jugement du modèle, dans trois configurations d'évaluation : les messages avec accord des annotateurs (Gold), désaccord (Ambiguous) et les contre-factuels de sentiment inversé (Synthetic). Ces exemples synthétiques sont générés automatiquement en demandant à GPT-4 de réécrire de vrais messages WhatsApp dans notre ensemble de données avec leur sentiment inversé (positif à négatif ou vice versa) - tout en préservant le sens, le ton culturel et le langage informel. Nous guidons ce processus à l'aide d'une taxonomie structurée de composantes porteuses de sentiments (p. ex. négation, emoji, ton, phrases clés; voir l'annexe A.8, tableau 12). Ces retournements contrefactuels servent d’opérationnalisation du concept de sentiment. Appliqué pour tester si les modèles répondent de manière appropriée aux changements affectifs, nous utilisons un protocole d'évaluation double avec des annotateurs humains et LLM-as-a-juge pour évaluer la plausibilité contrefactuelle et la qualité de l'explication.

p03-01.png

Tableau 1 : Exemples de désaccord entre annotateurs illustrant les complexités culturelles et linguistiques.

## Le présent document apporte les contributions suivantes :

Nous adaptons une approche de mesure des sciences sociales pour évaluer la capacité de raisonnement des modèles sur le langage, reformulant l'analyse de sentiment comme un problème de systématisation et de mesure de concepts.

Nous introduisons un cadre de diagnostic pour analyser comment les LLMs raisonnent sur le sentiment dans les communications informelles, mélangées de code et culturellement ancrées. Cela implique de créer des données synthétiques en utilisant une approche contrefactuelle basée sur une taxonomie des composantes du sentiment (par exemple, négation, emoji, ton).

Nous proposons un protocole d'évaluation double avec des annotateurs humains et un LLM-as-a-judge pour évaluer la qualité des explications et la plausibilité contrefactuelle. Grâce à cela, nous identifions des incohérences de raisonnement dans les LLMs, distinguant entre les erreurs réductibles et l'ambiguïté irréductible à travers les configurations d'évaluation.

## 2 Travaux connexes

Analyse des sentiments dans les communications informelles et multilingues : Bien que l'analyse des sentiments se soit largement concentrée sur des données en anglais issues de domaines structurés tels que les avis ou les actualités, la communication en contexte réel, dans des situations informelles, multilingues et à mélange de codes, présente des défis plus profonds (Choudhary et al., 2018). Les travaux antérieurs sur les sentiments en mélange de codes (par exemple, swahili-anglais, hindi-anglais) ont souligné la nécessité de ressources inclusives (Zhang et al., 2023 ; Doğruöz et al., 2023a,b ; Kaji et Shah, 2023), mais les données conversationnelles peu dotées en ressources dans les domaines de la santé ou des communautés restent peu explorées. Des travaux exploratoires récents sur des données WhatsApp multilingues et mixtes par code provenant de jeunes de Nairobi ont examiné la classification des sentiments basée sur la LLM et le raisonnement qualitatif en utilisant des mesures standard et une inspection manuelle (Ochieng et al., 2025). En nous appuyant sur cette ligne de travail, nous allons au-delà de l'analyse exploratoire en introduisant un cadre diagnostique structuré qui évalue la manière dont les LLM raisonnent sur le sentiment dans divers contextes d'évaluation, modélisent explicitement l'ambiguïté et testent la robustesse via des contre-factuels de sentiment inversé évalués avec des grilles communes basées sur l'humain et les LLM.

Évaluer le raisonnement des LLM : L'évaluation traditionnelle des sentiments repose sur des métriques comme l'exactitude et la F1, qui ne parviennent pas à capturer la manière dont les modèles raisonnent, surtout dans les cas ambigus ou culturellement situés (Lyu et al., 2024). Pour remédier à cela, des travaux récents ont exploré l'évaluation basée sur les explications par l'attribution de tokens, les rationalisations et les scores de confiance (Joshi et al., 2023 ; Dhaini et al., 2025). D'autres travaux ont montré que les LLM comme le GPT-4 peuvent servir d'évaluateurs, approchant souvent les évaluations humaines dans les tâches de génération (Liu et al., 2023). Cependant, un élément manquant dans cette littérature est l'utilisation de protocoles d'évaluation duale impliquant à la fois des juges humains et des LLMs appliquant des grilles communes. De telles approches sont particulièrement utiles dans les contextes de désaccord avec les annotateurs, où l’alignement interprétatif importe plus que l’exactitude d’une seule étiquette. Notre travail s'appuie sur et étend cette direction en comparant systématiquement les évaluations des modèles et des humains à travers divers exemples, y compris les messages ambigus et altérés de manière contre-factuelle.

Contrefactuels et évaluation contrastive en TALN : Les contrefactuels offrent un outil puissant pour sonder le raisonnement des modèles en introduisant des changements minimaux et ciblés dans les données d'entrée (Yang et al., 2021). En analyse de sentiment, ceux-ci inversent généralement la polarité par des changements de ton, de négation ou de choix de mots. Alors que les travaux antérieurs s'appuyaient souvent sur des constructions basées sur des règles ou synthétiques (Yang et al., 2021), nous utilisons GPT-4 pour générer des versions à sentiment inversé de messages - en passant de positif à négatif et vice versa - fondées sur une taxonomie de types de transformations telles que l'utilisation d'emojis, la substitution de phrases et la modulation du ton. Plus largement, notre approche s’aligne sur les travaux récents sur la variation des problèmes en tant que diagnostic pour le raisonnement (Xu et al., 2025), qui souligne la nécessité de perturbations systématiques à plusieurs niveaux, y compris des contrefactuels pour révéler les limites du modèle au-delà de la mémorisation.

## 3 Évaluation en tant que mesure: configuration expérimentale

## 3.1 Ensemble de données et annotation

Nous nous appuyons sur le WhatsApp Chat Dataset initialement collecté par Karusala et al. (2021) et annoté par Mondal et al. (2021), qui comprend des conversations multilingues entre de jeunes personnes vivant avec le VIH dans des bidonvilles de Nairobi, au Kenya. Ces discussions, tirées de deux groupes WhatsApp axés sur la santé et modérés par un facilitateur médical, sont informelles, riches en contexte et mélangent des codes en anglais, en swahili et en sheng. Tous les messages ont été anonymisés et les protocoles éthiques de la collection originale ont été strictement suivis. L'ensemble de données n'est pas rendu public en raison de sa sensibilité, mais les chercheurs peuvent en demander l'accès à des fins académiques.

Pour cette étude, nous avons développé un protocole d'annotation structuré axé sur le sentiment ancré culturellement, l'ambiguïté interprétative et l'expression spécifique au contexte. Conçu par des tests pilotes itératifs et des discussions avec des calibrateurs (voir Annexe A.1). Deux annotateurs formés - des jeunes kenyans âgés de 20 à 24 ans - ont étiqueté chaque message pour sentiment (positif, négatif, neutre), ont fourni des traductions en anglais au besoin et ont étiqueté les identificateurs de langue au niveau des mots. Les messages avec désaccord entre les annotateurs ont été conservés pour une évaluation ciblée. À partir de l'ensemble de données complet de 6 197 messages, nous définissons trois sous-ensembles d'évaluation: l'ensemble Gold (6 121 messages avec accord complet de l'annotateur), l'ensemble Ambiguous (76 messages avec désaccord) et l'ensemble Synthétique (messages sans sentiment générés à partir d'un pool de 1 547 messages non neutres utilisant GPT-4), voir tableau 5. Aucun post-traitement n'est appliqué pour normaliser les emojis, la ponctuation ou les expressions abrégées, car ces éléments font partie intégrante du ton communicatif et émotionnel des données.

## 3.2 Configuration de la tâche et du modèle

Nous encadrons l'analyse des sentiments comme une tâche de classification multi-classes par rapport aux messages WhatsApp informels et multilingues. Étant donné un message d'entrée, le modèle est invité à prédire une étiquette de sentiment (positive, négative ou neutre) et à générer une explication en langage naturel (max 200 mots). La tâche est réalisée via l'apprentissage en contexte en utilisant des invitations avec quelques exemples, avec des exemples manuellement sélectionnés à partir de l'Ensemble d'Or qui reflètent le mélange naturel de swahili, de Sheng et d'anglais, y compris à la fois des cas clairs et des cas légèrement ambigus (voir Tableau 7 en Annexe). Des comparaisons pilotes de trois stratégies d'incitation (définitions avec exemples, définitions seulement et pas de définitions) ont montré que les incitations combinant définitions et exemples produisaient les résultats les plus stables et les plus interprétables. Nous évaluons une gamme de LLMs variant en architecture et en taille, y compris GPT-4-Turbo et GPT-4-32k (OpenAI, 2023), Gemma-3-27B (Team et al., 2025), LLaMA-3-8B (Touvron et al., 2023), Mistral-7B (Jiang et al., 2023), OpenChat-3.5 (Wang et al., 2024), et Phi-4 (Gunasekar et al., 2023). Nous avons sélectionné des modèles pour refléter une utilisation réaliste dans des paramètres à faibles ressources, en contrastant des modèles légers et ouverts déployables localement avec de grands modèles propriétaires accessibles via des API. Phi-4 a été inclus malgré son marketing uniquement en anglais en raison de la forte performance du pilote sur le texte swahili-anglais à code mixte. Chaque modèle produit une étiquette de sentiment, une explication en langage naturel, des points forts au niveau des jetons et un score de confiance mis à l'échelle de 0 à 5. L'évaluation est effectuée sur trois partitions de données: Gold, Ambiguous et Synthetic.

## 3.3 Cadre de génération contrefactuel

Nous utilisons des contre-factuels à sentiment inversé comme test de diagnostic de contrainte, aligné avec le test de validité de l'hypothèse (Wallach et al., 2025), pour évaluer si les modèles détectent et expliquent des changements contrôlés de sentiment plutôt que pour construire un nouveau jeu de données de référence. En partant de 1,547 messages non neutres dans le Gold Set, nous demandons à GPT-4 de générer trois variantes à sentiment inversé par message, inversant la polarité originale (positive à négative ou vice versa) tout en préservant le sens, le ton et le style conversationnel. Certains messages nécessitent des modifications lexicales minimales, par exemple, Napenda wazo lako ("J'aime ton idée") → Sipendi wazo lako ("Je n'aime pas ton idée"). D'autres, cependant, exigent des changements plus profonds dans l'intention ou le ton, comme Sema tuu niache kukuaibisha ("Dis-moi simplement d'arrêter de t'embarrasser") → Sema tu niendelee kukusifu ("Dis-le simplement, pour que je continue de te louer"). Pour guider la génération à travers cette gamme de complexité, nous avons développé une taxonomie des composants porteurs de sentiment, incluant la négation, le ton, les emojis et les phrases de sentiment, qui informe la consigne de génération (Tableau 12). Plutôt que de sélectionner manuellement les sorties, nous appliquons une deuxième consigne GPT-4 qui sélectionne le meilleur candidat en fonction de la plausibilité, de la fluidité et de l'adéquation contextuelle (Tableau 9). Ce processus en deux étapes permet une variation plus riche au moment de la génération tout en favorisant l'interprétabilité et la cohérence des contre-factuels résultants. Les inversions sélectionnées constituent le Synthetic Set utilisé pour l'évaluation de la robustesse. L'évaluation humaine d'un sous-ensemble de ces contrefactuels est effectuée plus tard pour vérifier la qualité et les limites de surface (section 3.4). Nous discutons des implications de s'appuyer sur la génération et le filtrage basé sur LLM dans la section Limitations.

## 3.4 Protocole d’évaluation humain et LLM-as-a-judge

Nous évaluons les explications des modèles et les contre-factuels synthétiques à l'aide d'un protocole structuré, basé sur une grille d'évaluation, impliquant des annotateurs humains et GPT-4 en tant que juge automatisé. Cette double évaluation est conçue pour évaluer la qualité interprétative et la plausibilité contrefactuelle, et pour comparer les jugements humains et ceux des modèles. Pour les explications des modèles, deux annotateurs ont indépendamment évalué 480 explications tirées des ensembles Gold (180), Ambigu (120) et Synthetic (180). Tous les six modèles ont été inclus là où des explications étaient disponibles. Pour l'ensemble Ambiguous, seuls quatre modèles (LLaMA-3-8B, GPT-4-Turbo, GPT-4-32k et Gemma-3-27B) ont constamment produit des résultats utilisables, ce qui reflète la difficulté de ces cas. Les explications ont été notées sur la fidélité, la pertinence contextuelle ou culturelle, la cohérence logique et la clarté ou l'exhaustivité à l'aide d'une échelle binaire (0/1). Pour auditer la qualité de l'ensemble Synthetic, six annotateurs ont évalué un échantillon de 50 messages à sentiment inversé sur la fluidité, la naturalité, la clarté de l'inversion de sentiment et la préservation du sens, en utilisant également une échelle binaire (0/1). Cette évaluation humaine est conçue comme un contrôle de qualité diagnostique qui met en évidence des limites telles que la dérive sémantique ou l’inadéquation stylistique, plutôt que comme une validation exhaustive de tous les contre-factuels générés. GPT-4 a été invité à appliquer les mêmes rubriques en utilisant des instructions d'évaluation standardisées (Tableaux 10 et 8), permettant une comparaison directe entre les jugements humains et ceux des LLM. Dans le cadre de la mesure de Wallach et al. (2025), ce protocole correspond à l'étape d'interrogation, permettant d'analyser la validité du contenu (alignement entre les explications et le concept de sentiment) et la validité corrélative (comment la qualité de l'explication affecte l'interprétation et l'utilisation). Les définitions complètes des rubriques et des exemples d'annotations sont fournies en Annexe A.7.

## 4 Résultats et analyse

## 4.1 Performance globale du modèle

Pour prédire les étiquettes de sentiment comme référence, nous observons que la couverture du modèle varie considérablement selon les paramètres, en particulier sous une perturbation contrefactuelle révélant un axe clé de variation de la performance (voir le tableau 6). Alors que les modèles de haut niveau comme GPT-4-Turbo et GPT-4-32k, fournissent systématiquement des étiquettes pour tous les exemples (100% de couverture), plusieurs modèles à poids ouvert - notamment LLaMA-3-8B - affichent de fortes baisses, en particulier dans l'ensemble synthétique, où la couverture tombe aussi bas que 37,6%. Cette forte baisse suggère que même les réécritures fluides et inversées peuvent perturber le traitement du modèle, exposant la fragilité du modèle aux changements subtils du langage dans le ton, les emoji ou le phrasé.

Nous observons en outre que sur le Gold Set, tous les modèles obtiennent de solides scores moyens en F1. La meilleure performance est observée à partir de GPT-4-32k (0,90), Mistral-7B (0,90) et Gemma-3-27B (0,89). La plupart des modèles maintiennent un équilibre entre les classes de sentiment, mais la performance spécifique à chaque classe varie encore. LLaMA-3-8B sous-performe nettement sur le sentiment négatif (0,51), soulignant la difficulté de détecter la négativité plus implicite ou culturellement nuancée. Le sentiment neutre est généralement la classe la plus difficile, faisant écho aux résultats antérieurs sur l'affect sous-spécifié et le ton implicite. Ces résultats établissent des références solides tout en soulignant des lacunes à la fois en robustesse et en sensibilité aux classes, ce qui motive une analyse plus approfondie du raisonnement du modèle et de la qualité des explications.

## 4.2 Qualité du raisonnement dans les explications LLM

p06-01.png

Figure 1 : Notes d’explication moyennes fondées sur les rubriques pour tous les modèles.

Nous avons évalué la qualité d'explication du raisonnement des modèles sur le sentiment d'un message en utilisant des scores basés sur des rubriques provenant à la fois d'annotateurs humains et de systèmes LLM-as-a-judge basés sur GPT-4, voir Figure 1. Dans tous les modèles et dimensions, nous observons un large accord dans les classements relatifs entre les deux sources de notation, bien que les notations LLM en tant que juge aient tendance à être globalement plus généreuses. GPT-4-32k et GPT-4-Turbo obtiennent systématiquement les meilleurs scores dans toutes les rubriques, avec des notes presque parfaites de la part des humains et des LLM. Gemma-3-27B obtient également de bons résultats, avec des cotes élevées pour la fidélité, la cohérence logique et la pertinence culturelle, bien qu'avec de modestes baisses de clarté. En revanche, Phi-4, OpenChat-3.5, LLaMA-3-8B et Mistral-7B montrent des performances nettement inférieures, en particulier sur les dimensions de fidélité et de clarté les plus sensibles aux hallucinations et à la sous-spécification. Les évaluateurs humains étaient notamment plus stricts dans ces domaines, en particulier pour les modèles à poids ouvert, révélant que les évaluations basées sur la LLM peuvent surestimer la qualité des explications. Malgré ces différences dans l'ampleur des scores, les tendances au niveau des grilles d'évaluation sont cohérentes : la Cohérence Logique est la dimension la plus forte sur la plupart des modèles, tandis que la Fidélité, l'Appropriation Culturelle et la Clarté & Complétude exposent les principales faiblesses des systèmes moins capables. Il est intéressant de noter que Mistral-7B, qui a mené dans la classification F1, se classe le plus bas dans la qualité de l'explication par les deux sources d'évaluation, soulignant un décalage persistant entre l'exactitude prédictive et la qualité du raisonnement. Inversement, les modèles les plus forts (variantes GPT-4 et Gemma) présentent à la fois des performances de classification élevées et un raisonnement explicatif robuste. Ces résultats soulignent l'importance d'une évaluation axée sur l'explication, car une précision élevée de la tâche peut à elle seule masquer de graves limitations dans la compréhension et le raisonnement du modèle.

## 4.3 Exploration de la robustesse des LLM face à un ensemble synthétique (inversions contre-factuelles)

p06-02.png

Tableau 2 : Moyenne des scores sur la base des rubriques pour les flips synthétiques.

Nous avons catégorisé chaque contre-factuel par sa transformation principale et avons constaté que les inversions modifiaient le plus souvent les mots-clés, les phrases, le ton et les composants emoji porteurs de sentiment, qui sont essentiels à la signalisation de sentiment explicite et stylistique, voir Figure 3. Les transformations impliquant la négation, le cadrage de l'intention ou la modulation de valence, qui nécessitent un raisonnement plus interprétatif, étaient moins fréquentes. D'après notre analyse, le GPT-4 a souvent produit des retournements synthétiques plausibles (voir des exemples dans le tableau 14). Nous avons évalué la qualité des flips synthétiques en utilisant des jugements basés sur des rubriques à la fois des annotateurs humains et des LLMs-as-Judges (GPT-4-Turbo et GPT-4-32k), voir le tableau 2. Les évaluations LLM étaient uniformément élevées-presque parfaites en fluidité, naturel, clarté du flip, et légèrement inférieures pour la préservation du sens. Les annotateurs humains, cependant, étaient nettement plus stricts, en particulier en matière de naturalité et de préservation du sens, révélant des lacunes significatives dans la façon dont la qualité de surface et la qualité sémantique sont perçues. En particulier, les humains ont signalé de nombreux cas comme sémantiquement incorrects ou stylistiquement non naturels, malgré leur aisance formelle. L'analyse manuelle a révélé que les retournements positifs à négatifs posaient de plus grands défis. Les LLM ont fréquemment surcorrigé, introduisant un ton dur ou exagéré, en particulier dans les entrées à code mixte (voir le tableau 15). Inversement, les inversions de négatif à positif tendaient à être plus fluides et culturellement appropriées. Alors que les évaluateurs humains pénalisent les changements de positif à négatif pour un ton dur ou une dérive de sujet, les LLM en tant que juges donnent souvent des notes élevées même dans de tels cas, ce qui suggère qu’ils sont moins sensibles aux changements subtils de sens ou de registre. Bien que le sentiment inversé soit souvent correct, le modèle avait du mal avec les entrées non anglaises et les mélanges de codes, normalisant fréquemment les abréviations locales, traduisant le contenu en anglais, ou réécrivant les messages en Kiswahili standard (Kiswahili Sanifu), modifiant ainsi la composition linguistique originale (voir le troisième exemple dans le Tableau 14).

p07-01.png

Tableau 3: F1 effectif avant et après les retournements de sentiment contrefactuels.

Pour quantifier la robustesse du modèle en cours de transformation, nous calculons Efficient F1-le produit de F1 et la couverture. Comme le montre le tableau 3, le GPT-4-Turbo et le GPT-4-32k ont tous deux maintenu des performances élevées ou améliorées après le glissement (jusqu'à 0,980). En revanche, les modèles de taille moyenne et ouverts ont subi des baisses significatives (0,40-0,47), entraînées à la fois par des erreurs de classification et des sorties partielles. Notamment, Phi-4 a préservé la couverture mais a sous-performé sur les basculements positifs, indiquant une généralisation fragile. Au-delà de l’exactitude de l’étiquetage, la qualité de l’explication révèle encore cette fragilité. Sur l'Ensemble Synthétique, seules les variantes de GPT-4 ont produit un raisonnement systématiquement fidèle, cohérent, culturellement ancré et sensible au contexte. D'autres modèles ont souvent généré des explications fluides mais incorrectes après que le sentiment ait été renversé, avec de fortes baisses de fidélité et de complétude - en particulier pour Mistral-7B, OpenChat-3.5 et LLaMA-3-8B (tableau 16).

## 4.4 Comment la confiance et l'alignement du modèle reflètent-ils l'ambiguïté interprétative?

p07-02.png

Tableau 4 : Confiance effective sur l'ensemble synthétique.

Pour évaluer l’étalonnage de la confiance, nous indiquons la confiance et la couverture moyennes du modèle pour les ensembles de l’or et des métaux synthétiques (tableau 17). Alors que la plupart des modèles maintiennent une confiance élevée sur le Gold Set, seules les variantes GPT-4 et Phi-4 maintiennent à la fois une confiance élevée et une couverture presque complète sur les entrées contrefactuelles. En revanche, des modèles comme Gemma-3-27B et OpenChat-3.5 semblent trop confiants malgré le fait qu’ils ignorent plus de la moitié des messages retournés. Pour quantifier cela davantage, nous calculons un score de confiance effectif (confiance × couverture), rapporté dans le tableau 4, révélant une forte baisse pour les modèles ouverts, soulignant leur fragilité sous des changements de sentiment minimes. Bien que le Gold Set contienne des messages avec un accord humain complet, les modèles ne montrent qu'un alignement modéré les uns avec les autres. Comme le montre la Figure 2, le plus haut accord est observé entre Gemma-3-27B et Phi-4 (κ = 0,73), et entre GPT-4-Turbo et GPT-4-32k (κ = 0,70). Cependant, d'autres paires montrent un accord plus faible, comme GPT-4-Turbo et Mistral-7B (κ = 0,48), malgré des scores F1 moyens similaires. Cela suggère que même dans des cas « clairs », les LLM divergent dans leur interprétation, reflétant des différences dans la façon dont ils pesent le ton, les indices et le contexte culturel.

## 5 Discussion

LLMs-as-Generators: Crafting Cultural Counterfactuals L'utilisation de GPT-4 pour générer des contrefactuels à tendance sentimentale a révélé à la fois les forces du modèle et ses limites. Souvent, il a produit des inversions fluides, contextuellement appropriées, qui ont réussi à inverser le sentiment tout en préservant le ton et le style informel. Cependant, notre analyse diagnostique a mis en évidence des faiblesses clés. Des retournements du positif au négatif ont fréquemment introduit une intensité émotionnelle exagérée, suggérant que le modèle a du mal à calibrer les sentiments négatifs dans des contextes subtils et conversationnels. De plus, alors que le GPT-4 fournissait des étiquettes autodéclarées pour les composants qu'il modifiait (p. ex., ton, emoji, phrasé), ces attributions étaient souvent imprécises ou incohérentes. Ces résultats soulignent à la fois le potentiel et la fragilité de l'utilisation des LLMs pour générer des données synthétiques ancrées culturellement et mettent en évidence le besoin continu d'itération dans les instructions de prompt ainsi que de supervision humaine lorsque la précision sur le ton, le sens et la structure linguistique est essentielle.

LLMs-as-Judges : Évaluation des contre-factuels Nous avons utilisé GPT-4 comme juge pour évaluer la qualité des messages dont le sentiment a été inversé, en sélectionnant la meilleure réécriture parmi trois variantes générées, puis en notant l'inversion sélectionnée pour la fluidité, la naturalité, la préservation du sens et l'inversion réussie du sentiment. Cette approche a simplifié l'évaluation et mis à l'échelle le pipeline de génération. Dans de nombreux cas, les sélections du GPT-4 se sont alignées sur les jugements humains. Cependant, comme ces décisions reposent entièrement sur les critères internes du modèle, nous avons observé des incohérences, en particulier pour les messages non anglais ayant une signification culturelle. Par exemple, certains retournements sélectionnés ont introduit des changements subtils dans le ton ou un phrasé plus formel, réduisant la fidélité culturelle même lorsque le sentiment a été inversé avec précision. Dans d'autres cas, nous observons que GPT-4 a réussi à produire des retournements plausibles qui ont changé le sentiment perçu d'un message, cela a été réalisé de différentes manières, qui ne reflètent pas nécessairement les changements les plus minimes pour atteindre cet effet. Par exemple, l'inversion de "Hahaha" (+) pouvait être réalisée par "Not funny" (-) ou "Ughhh," (-) ou "This is not funny at all" (-). Ces insights suggèrent que des vérifications supplémentaires devraient être mises en place dès l'étape de filtrage pour évaluer si les flips sont effectivement cohérents avec le ton, la formulation, la composition linguistique ou la signification culturelle du message original afin de garantir que les variantes choisies sont véritablement les transformations les plus fidèles. Ces résultats soulignent la nécessité d'une validation humaine à chaque étape, en particulier lors de l'utilisation de LLM pour juger un langage multilingue nuancé dans des contextes à faibles ressources.

La prédiction n'est pas une « compréhension ». Des modèles tels que Mistral-7B, Phi-4 et OpenChat-3.5 obtiennent des scores compétitifs sur les métriques standard, mais génèrent des explications qui manquent souvent de cohérence, de fidélité ou d'ancrage culturel, en particulier dans les cas où le sentiment est subtil, indirect ou stylistiquement intégré, comme le révèle l'évaluation humaine. Ces lacunes de raisonnement deviennent encore plus prononcées sous des contre-factuels de sentiment, avec des effets inversés conduisant à de fortes baisses de performance - jusqu'à 0,47 F1 pour les modèles à poids ouvert - exposant une généralisation fragile à des changements plausibles de ton, d'emoji ou de phrasé. En revanche, GPT-4-Turbo et GPT-4-32k démontrent une plus grande robustesse à la fois dans la prédiction et le raisonnement, ce qui suggère que l'échelle et le réglage plus fort des instructions soutiennent un raisonnement plus stable.

Les LLM varient non seulement en exactitude, mais aussi en scores d'accord sur la vision du monde. Les scores d'accord entre les modèles restent faibles, même sur l'Ensemble Or, où les annotateurs humains étaient unanimes. Cette divergence reflète non seulement la sensibilité du modèle aux indices de surface, mais aussi des différences plus profondes dans la manière dont les LLMs encodent les a priori de sentiment, la nuance culturelle et le style conversationnel. Le fait que GPT-4-Turbo et Mistral-7B puissent produire des F1 similaires tout en divergeant dans l’accord des étiquettes (κ = 0,48) illustre que nous ne comparons pas simplement de meilleurs ou de pires modèles, mais différents cadres d’interprétation. Cependant, nous ne comprenons pas les modèles sous-jacents aux cadres interprétatifs, ni dans quelle mesure ils correspondent à la théorie existante, et la cohérence du raisonnement varie considérablement selon les modèles, en particulier les modèles à pondération ouverte.

Bien que les scores de confiance moyens restent élevés d'un modèle à l'autre, seuls les modèles d'OpenAI (GPT-4-Turbo et GPT-4-32k) maintiennent systématiquement une confiance élevée, une couverture complète des données perturbées, des prédictions précises et un raisonnement fiable. En revanche, les modèles tels que Phi-4 présentent également une confiance élevée et une large couverture, mais l'inspection manuelle révèle des erreurs de raisonnement fréquentes, mettant en évidence un écart entre la confiance et l'exactitude.

L’annotation comme site de complexité interprétative Notre étude met en évidence les complexités de la conception de protocoles d’annotation robustes pour des données réelles et nuancées. Les annotateurs ont fréquemment rencontré des cas extrêmes qui ont exposé une ambiguïté dans la façon dont le sentiment devrait être étiqueté, en particulier lorsque l'affect était intégré culturellement ou contextuellement. Cela renforce la reconnaissance croissante en NLP centrée sur l'humain que l'annotation est un processus interprétatif nécessitant itération, ancrage théorique et gestion réfléchie des désaccords.

Le sentiment est structuré par le contexte Notre travail remet en question les vues simplifiées du sentiment comme binaire ou fixe, le présentant plutôt comme dépendant du contexte et sémantiquement stratifié. Alors que notre définition initiale dans le protocole d'annotation et la taxonomie des composants visait à capturer plus de nuances, plus de spécification est nécessaire. Par exemple, la dépendance au contexte s'est avérée centrale dans l'interprétation, comme on peut le voir dans nos exemples d'annotation. Il existe de nombreux aspects qui peuvent façonner ce que signifie la dépendance au contexte en tant qu'élément du sentiment. Comme l'illustre notre étude, le contexte peut être informé par : le sujet de la conversation (par exemple, les conseils de santé) ; les normes culturelles (par exemple, au Kenya) ; ou les indices religieux ; ainsi que d'autres dynamiques interpersonnelles (par exemple, ce que le destinataire d'un message suppose ou sait de son auteur) qui peuvent être plus difficiles à capturer ou à spécifier. Pourtant, les travaux futurs devront élargir les efforts pour systématiser et formaliser davantage les composantes du sentiment afin de pouvoir atteindre des approches d'évaluation plus robustes.

## 6 Conclusion

Nous reformulons l'analyse de sentiments dans des contextes peu dotés et culturellement nuancés comme un problème de raisonnement, et non simplement de classification. À l'aide d'un cadre de diagnostic fondé sur la mesure des sciences sociales, nous évaluons la façon dont les LLM interprètent le sentiment dans des messages WhatsApp multilingues et mélangés à du code provenant de groupes de santé des jeunes de Nairobi. Nos résultats révèlent que si les LLM de haut niveau démontrent une robustesse interprétative, les modèles ouverts échouent souvent sous ambiguïté et nuance culturelle, mettant en évidence de profondes lacunes dans la qualité du raisonnement. Alors que le sentiment devient de plus en plus une tâche de référence pour le NLP du monde réel, notre travail encourage un passage de la précision à étiquette fixe à une évaluation consciente du contexte et culturellement ancrée. Les systèmes de sentiments futurs doivent être jugés non seulement par l’étiquette qu’ils attribuent, mais aussi comment et pourquoi ils raisonnent de cette façon.

## Limites

Bien que notre cadre de diagnostic offre une perspective plus profonde dans le raisonnement des sentiments, plusieurs limites demeurent:

(1) Le sentiment lui-même reste une construction intrinsèquement subjective. Notre systématisation LLM guidée des composants de texte comme la négation, le ton, les emojis, les mots-clés et les reformulations de phrase semble raisonnable (validité faciale) et peut capturer les aspects les plus saillants du concept de sentiment (validité du contenu). Cependant, des recherches supplémentaires sont nécessaires pour examiner si cette systématisation spécifie pleinement tous les critères observables liés au sentiment (validité substantielle) (Wallach et al., 2025) ; ainsi que la manière dont les composantes peuvent se rapporter les unes aux autres ; et si son opérationnalisation via le LLM-en-tant-que-juge est cohérente et cohérente avec l'interprétation interne des LLM de ces composantes.

(2) Notre pipeline de génération de contreparties utilise un processus d'invitation en deux étapes : GPT-4 génère d'abord trois variantes inversées d'un message, puis sélectionne la plus plausible pour l'inclure. Bien que cette étape de filtrage améliore la fluidité et l'ajustement contextuel, elle repose entièrement sur les critères internes du modèle, que nous ne validons pas de manière indépendante. Les travaux futurs devraient examiner comment ce processus de sélection affecte la qualité des flips, ce qui peut être perdu ou modifié pendant le filtrage, et intégrer des contrôles humains pour s’assurer que les flips sélectionnés reflètent fidèlement la transformation du sentiment souhaité et préservent la fidélité linguistique et contextuelle.

(3) Notre étude se concentre sur un ensemble de données unique et culturellement spécifique de messages WhatsApp liés à la santé provenant de jeunes de Nairobi. Bien que ce cadre soit choisi intentionnellement pour mettre en évidence l'ambiguïté et la nuance contextuelle, il limite la généralisation directe à d'autres populations ou contextes sociolinguistiques. Nous considérons le cadre lui-même comme transférable, mais son application à d'autres langues mélangées, groupes d'âge ou contextes culturels reste une direction importante pour les recherches futures.

## Considération éthique

Cette étude utilise des messages WhatsApp anonymisés provenant de groupes de santé des jeunes de Nairobi, recueillis avec consentement dans le cadre de protocoles de recherche antérieurs. Toutes les données ont été examinées pour supprimer les informations d'identification et le contenu sensible. Notre utilisation des LLM pour générer des données synthétiques sur les sentiments dans un environnement mixte et culturellement fondé soulève d'importantes considérations éthiques. La langue reflète l'identité, et les réécritures synthétiques, surtout dans des contextes informels et multilingues, doivent être manipulées avec soin pour éviter d'effacer les nuances ou de renforcer les stéréotypes. Bien que nous ayons conçu des invites pour préserver le ton et l'intention, les LLMs peuvent encore encoder des biais nocifs. Nous soulignons l'importance de la sensibilité culturelle, de l'évaluation contextuelle et de la collaboration avec des experts locaux pour garantir une analyse respectueuse et responsable.

## Notes

1 La pratique où les locuteurs multilingues passent fluidement d'une langue à l'autre dans une conversation

2 Swahili-Anglais : « Si tu n'es pas à l'école, reste là. » Bien que décontracté, cela traduit souvent une attitude dédaigneuse, reflétant la norme culturelle qui lie l’éducation à la légitimité intellectuelle.

3 mimi signifie "moi" en swahili

4 Un argot urbain parlé par les jeunes au Kenya, mélangeant le swahili, l'anglais et les langues locales.

5 sawa tu signifie "juste okay", mais peut impliquer de la résignation ou de la frustration selon le ton et le contexte.

6 Un contre-factuel est une variante d’un message réel dont le sentiment a été inversé.

7 Confiance rapportée par le modèle, le cas échéant.

8 La couverture reflète le pourcentage d’exemples pour lesquels un modèle a renvoyé une étiquette de sentiment valide.

## Références

John Langshaw Austin. 1975. How to do things with words. Harvard university press.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. Advances in Neural Information Processing Systems, 2020-December.

Michael Burnham. 2024. What is sentiment meant to mean to language models? Research & Politics, 11(4):20531680241307941.

Nurendra Choudhary, Rajat Singh, Ishita Bindlish, and Manish Shrivastava. 2018. Sentiment analysis of code-mixed languages leveraging resource rich languages.

Emily Corvi, Hannah Washington, Stefanie Reed, Chad Atalla, Alexandra Chouldechova, P Alex Dow, Jean Garcia-Gathright, Nicholas Pangakis, Emily Sheng, Dan Vann, et al. 2025. Taxonomizing representational harms using speech act theory. arXiv preprint arXiv:2504.00928.

Mahdi Dhaini, Kafaite Zahra Hussain, Efstratios Zaradoukas, and Gjergji Kasneci. 2025. Evalxnlp: A framework for benchmarking post-hoc explainability methods on nlp models. Preprint, arXiv:2505.01238.

A. Seza Doğruöz, Sunayana Sitaram, Barbara E. Bullock, and Almeida Jacqueline Toribio. 2023a. A survey of code-switching: Linguistic and social perspectives for language technologies. In Annual Meeting of the Association for Computational Linguistics.

A. Seza Doğruöz, Sunayana Sitaram, and Zheng-Xin Yong. 2023b. Representativeness as a forgotten lesson for multilingual and code-switched data collection and preparation. In Conference on Empirical Methods in Natural Language Processing.

Xia Fang, Magdalena Rychlowska, and Jens Lange. 2022. Cross-cultural and inter-group research on emotion perception. Journal of Cultural Cognitive Science, 6:1-7.

Suriya Gunasekar, Yi Zhang, Jyoti Aneja, Caio César Teodoro Mendes, Allie Del Giorno, Sivakanth Gopi, Mojan Javaheripi, Piero Kauffmann, Gustavo de Rosa, Olli Saarikivi, Adil Salim, Shital Shah, Harkirat Singh Behl, Xin Wang, Sébastien Bubeck, Ronen Eldan, Adam Tauman Kalai, Yin Tat Lee, and Yuanzhi Li. 2023. Textbooks are all you need. Preprint, arXiv:2306.11644.

Michael Alexander Kirkwood Halliday. 2014. Language as social semiotic. The Discourse Studies Reader. Amsterdam: John Benjamins, pages 263-272.

Albert Q. Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, Lélio Renard Lavaud, Marie-Anne Lachaux, Pierre Stock, Teven Le Scao, Thibaut Lavril, Thomas Wang, Timothée Lacroix, and William El Sayed. 2023. Mistral 7b. Preprint, arXiv:2310.06825.

Brihi Joshi, Aaron Chan, Ziyi Liu, Shaoliang Nie, Maziar Sanjabi, Hamed Firooz, and Xiang Ren. 2023. Er-test: Evaluating explanation regularization methods for language models. Preprint, arXiv:2205.12542.

Arshad Kaji and Manan Shah. 2023. Contextual code switching for machine translation using language models.

Naveena Karusala, David Odhiambo Seeh, Cyrus Mugo, Brandon L Guthrie, Megan Andreas Moreno, Grace C John-Stewart, Irene Inwani, Richard J. Anderson, and Keshet Ronen. 2021. "that courage to encourage": Participation and aspirations in chat-based peer support for youth living with hiv. Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems.

Kristen A. Lindquist. 2021. Language and emotion: Introduction to the special issue. Affective Science, 2:91-98.

Chuchu Liu, Fan Fang, Xu Lin, Tie Cai, Xu Tan, Jianguo Liu, and Xin Lu. 2021. Improving sentiment analysis accuracy with emoji embedding. Journal of Safety Science and Resilience, 2(4):246-252.

Yang Liu, Dan Iter, Yichong Xu, Shuohang Wang, Ruochen Xu, and Chenguang Zhu. 2023. G-eval: NLG evaluation using gpt-4 with better human alignment. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 2511-2522, Singapore. Association for Computational Linguistics.

Qing Lyu, Marianna Apidianaki, and Chris CallisonBurch. 2024. Towards faithful model explanation in nlp: A survey. Computational Linguistics, 50:657-723.

David Matsumoto. 1990. Cultural similarities and differences in display rules. Motivation and Emotion, 14:195-214.

Saif M. Mohammad. 2017. Challenges in sentiment analysis. pages 61-83.

Ishani Mondal, Kalika Bali, Mohit Jain, Monojit Choudhury, Ashish Sharma, Evans Gitau, Jacki O'Neill, Kagonya Awori, and Sarah Gitau. 2021. A linguistic annotation framework to study interactions in multilingual healthcare conversational forums. In Proceedings of the Joint 15th Linguistic Annotation Workshop (LAW) and 3rd Designing Meaning Representations (DMR) Workshop, pages 66-77, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Pansy Nandwani and Rupali Verma. 2021. A review on sentiment analysis and emotion detection from text. Social network analysis and mining, 11(1):81.

Millicent Ochieng, Varun Gumma, Sunayana Sitaram, Jindong Wang, Vishrav Chaudhary, Keshet Ronen, Kalika Bali, and Jacki O'Neill. 2025. Beyond metrics: Evaluating LLMs effectiveness in culturally nuanced, low-resource real-world scenarios. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 230-247, Vienna, Austria. Association for Computational Linguistics.

Jacki O'Neill and David Martin. 2003. Text chat in action. In Proceedings of the 2003 ACM International Conference on Supporting Group Work, GROUP '03, page 40-49, New York, NY, USA. Association for Computing Machinery.

Ikechukwu Onyenwe, Samuel Nwagbo, Njideka Mbeledogu, and Ebele Onyedinma. 2020. The impact of political party/candidate on the election results from a sentiment analysis perspective using# anambradecides2017 tweets. Social Network Analysis and Mining, 10(1):55.

OpenAI. 2023. Gpt-4 technical report.

Neeraj Anand Sharma, A. B.M.Shawkat Ali, and Muhammad Ashad Kabir. 2024. A review of sentiment analysis: tasks, applications, and deep learning techniques. International Journal of Data Science and Analytics 2024 19:3, 19:351-388.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, Gaël Liu, Francesco Visin, Kathleen Kenealy, Lucas Beyer, Xiaohai Zhai, Anton Tsitsulin, Robert Busa-Fekete, Alex Feng, Noveen Sachdeva, Benjamin Coleman, Yi Gao, Basil Mustafa, Iain Barr, Emilio Parisotto, David Tian, Matan Eyal, Colin Cherry, Jan-Thorsten Peter, Danila Sinopalnikov, Surya Bhupatiraju, Rishabh Agarwal, Mehran Kazemi, Dan Malkin, Ravin Kumar, David Vilar, Idan Brusilovsky, Jiaming Luo, Andreas Steiner, Abe Friesen, Abhanshu Sharma, Abheesht Sharma, Adi Mayrav Gilady, Adrian Goedeckemeyer, Alaa Saade, Alex Feng, Alexander Kolesnikov, Alexei Bendebury, Alvin Abdagic, Amit Vadi, András György, André Susano Pinto, Anil Das, Ankur Bapna, Antoine Miech, Antoine Yang, Antonia Paterson, Ashish Shenoy, Ayan Chakrabarti, Bilal Piot, Bo Wu, Bobak Shahriari, Bryce Petrini, Charlie Chen, Charline Le Lan, Christopher A. ChoquetteChoo, CJ Carey, Cormac Brick, Daniel Deutsch, Danielle Eisenbud, Dee Cattle, Derek Cheng, Dimitris Paparas, Divyashree Shivakumar Sreepathihalli, Doug Reid, Dustin Tran, Dustin Zelle, Eric Noland, Erwin Huizenga, Eugene Kharitonov, Frederick Liu, Gagik Amirkhanyan, Glenn Cameron, Hadi Hashemi, Hanna Klimczak-Plucińska, Harman Singh, Harsh Mehta, Harshal Tushar Lehri, Hussein Hazimeh, Ian Ballantyne, Idan Szpektor, Ivan Nardini, Jean Pouget-Abadie, Jetha Chan, Joe Stanton, John Wieting, Jonathan Lai, Jordi Orbay, Joseph Fernandez, Josh Newlan, Ju yeong Ji, Jyotinder Singh, Kat Black, Kathy Yu, Kevin Hui, Kiran Vodrahalli, Klaus Greff, Linhai Qiu, Marcella Valentine, Marina Coelho, Marvin Ritter, Matt Hoffman, Matthew Watson, Mayank Chaturvedi, Michael Moynihan, Min Ma, Nabila Babar, Natasha Noy, Nathan Byrd, Nick Roy, Nikola Momchev, Nilay Chauhan, Noveen Sachdeva, Oskar Bunyan, Pankil Botarda, Paul Caron, Paul Kishan Rubenstein, Phil Culliton, Philipp Schmid, Pier Giuseppe Sessa, Pingmei Xu, Piotr Stanczyk, Pouya Tafti, Rakesh Shivanna, Renjie Wu, Renke Pan, Reza Rokni, Rob Willoughby, Rohith Vallu, Ryan Mullins, Sammy Jerome, Sara Smoot, Sertan Girgin, Shariq Iqbal, Shashir Reddy, Shruti Sheth, Siim Põder, Sijal Bhatnagar, Sindhu Raghuram Panyam, Sivan Eiger, Susan Zhang, Tianqi Liu, Trevor Yacovone, Tyler Liechty, Uday Kalra, Utku Evci, Vedant Misra, Vincent Roseberry, Vlad Feinberg, Vlad Kolesnikov, Woohyun Han, Woosuk Kwon, Xi Chen, Yinlam Chow, Yuvein Zhu, Zichuan Wei, Zoltan Egyed, Victor Cotruta, Minh Giang, Phoebe Kirk, Anand Rao, Kat Black, Nabila Babar, Jessica Lo, Erica Moreira, Luiz Gustavo Martins, Omar Sanseviero, Lucas Gonzalez, Zach Gleicher, Tris Warkentin, Vahab Mirrokni, Evan Senter, Eli Collins, Joelle Barral, Zoubin Ghahramani, Raia Hadsell, Yossi Matias, D. Sculley, Slav Petrov, Noah Fiedel, Noam Shazeer, Oriol Vinyals, Jeff Dean, Demis Hassabis, Koray Kavukcuoglu, Clement Farabet, Elena Buchatskaya, Jean-Baptiste Alayrac, Rohan Anil, Dmitry, Lepikhin, Sebastian Borgeaud, Olivier Bachem, Armand Joulin, Alek Andreev, Cassidy Hardin, Robert Dadashi, and Léonard Hussenot. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. 2023. Llama: Open and efficient foundation language models.

Hanna Wallach, Meera Desai, A Feder Cooper, Angelina Wang, Chad Atalla, Solon Barocas, Su Lin Blodgett, Alexandra Chouldechova, Emily Corvi, P Alex Dow, et al. 2025. Position: Evaluating generative ai systems is a social science measurement challenge. arXiv preprint arXiv:2502.00561.

Guan Wang, Sijie Cheng, Xianyuan Zhan, Xiangang Li, Sen Song, and Yang Liu. 2024. Openchat: Advancing open-source language models with mixed-quality data. Preprint, arXiv:2309.11235.

Mayur Wankhade, Annavarapu Chandra Sekhara Rao, and Chaitanya Kulkarni. 2022. A survey on sentiment analysis methods, applications, and challenges. Artificial Intelligence Review 2022 55:7, 55:5731-5780.

Xinnuo Xu, Rachel Lawrence, Kshitij Dubey, Atharva Pandey, Fabian Falck, Risa Ueno, Aditya Nori, Rahul Sharma, Amit Sharma, and Javier González. 2025. Re-imagine: Symbolic benchmark synthesis for reasoning evaluation. In ICLR 2025 - Workshop on Reasoning and Planning for LLMs.

Linyi Yang, Jiazheng Li, Padraig Cunningham, Yue Zhang, Barry Smyth, and Ruihai Dong. 2021. Exploring the efficacy of automatically generated counterfactuals for sentiment analysis. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 306-316, Online. Association for Computational Linguistics.

Byungkyu Yoo and Julia Taylor Rayz. 2021. Understanding emojis for sentiment analysis. In The international FLAIRS conference proceedings, volume 34.

Junfeng Zhang. 2024. Sentiment and language: A sociosemiotic analysis. Philosophy Journal, 3(1):118-127.

Ruochen Zhang, Samuel Cahyawijaya, Jan Christian Blaise Cruz, Genta Winata, and Alham Aji. 2023. Multilingual large language models are not (yet) code-switchers. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 12567-12582, Singapore. Association for Computational Linguistics.

## A Annexe

## A.1 Protocole d'annotation

Annotateurs et Processus. Ce protocole a été développé pour guider l'annotation cohérente des messages WhatsApp informels et multilingues échangés entre les jeunes de Nairobi. Deux annotateurs formés – tous deux parlant couramment l’anglais, le swahili et le sheng – ont appliqué le protocole pendant un mois. L'annotation a porté sur 6 197 messages tirés d'un ensemble de données de conversations informelles, codées-mixées, entre des jeunes vivant avec le VIH. Le travail a été effectué sur Excel. Les annoteurs ont étiqueté chaque message indépendamment, le traitant comme un énoncé autonome tout en tenant compte du contexte culturel, du code-switching et de l’utilisation des emoji. Nous avons commencé par un ensemble de calibration de 100 exemples étiquetés conjointement, suivi d'une annotation indépendante avec des réunions régulières pour discuter des cas limites et résoudre les ambiguïtés.

Catégories de sentiment. Les messages ont été étiquetés comme Négatifs (-1), Neutres (0), ou Positifs (1) en fonction de l'affect exprimé. Les annotateurs ont reçu pour instruction de :

Étiqueter comme négatif si le message exprimait de la frustration, de la tristesse, de la critique ou de la détresse (par exemple, "Je suis fatigué !!!", "Vous avez un problème mental").

Étiqueter comme neutre si le message véhiculait des informations, une conversation de routine ou des salutations générales sans sentiment fort (par exemple, «Quand venez-vous?», «Bonjour»).

Étiquetez comme positif si le message exprime de la joie, du soutien, de la fierté ou de l'optimisme (par exemple, « Je suis très heureux d'interagir et de partager avec vous! »).

Ambiguité et nuance culturelle. Les annoteurs ont signalé les cas ambigus avec des justifications écrites. Compte tenu de la nature culturelle et multilingue des données, une attention particulière a été accordée au ton, aux idiomes, à l'utilisation des emojis et aux expressions d'affect spécifiques au contexte.

## A.2 Sous-ensembles d’évaluation

p13-01.png

Tableau 5 : Distribution des messages par sentiment.

## A.3 Performance globale du modèle

p13-02.png

Tableau 6 : Cotes F1 par classe de sentiment sur le Gold Set, Pre-CF (exemples originaux positifs/négatifs utilisés pour générer des contrefactuels) et Post-CF (contrefactuels synthétiques avec sentiment inversé). Le taux de couverture (%) reflète la proportion d'exemples pour lesquels un modèle a retourné une étiquette de sentiment valide.

## A.4 Accord de prédiction entre les modèles

p13-03.png

Figure 2 : Accord de Cohen's κ entre les prédictions des modèles sur l'ensemble Gold. Malgré un accord total des annotateurs, les modèles montrent seulement une cohérence par paires modérée, indiquant une divergence dans leur raisonnement sous-jacent et leur sensibilité aux indices de sentiment.

## A.5 Demandes de modèle

p14-01.png

Tableau 7 : Demande d'instructions pour la classification des sentiments communs, la justification et la notation de confiance.

p14-02.png

Tableau 8 : Invite utilisée pour évaluer la qualité des contre-factuels synthétiques selon quatre dimensions de la grille d'évaluation.

p14-03.png

Tableau 9 : invites combinées pour générer et sélectionner des retournements de sentiment contrefactuel.

p14-04.png

Tableau 10 : Prompt utilisé pour évaluer la qualité des explications dans quatre dimensions de la rubrique.

## A.6 Autres exemples tirés de notre ensemble de données WhatsApp : nuances culturelles et désaccord des annoteurs

p15-01.png

Tableau 11 : Exemples de nuances culturelles et de leurs interprétations en fonction du contexte.

## A.7 Rubriques d'évaluation

## A.7.1 Explication Rubrique d'évaluation

Chaque explication générée par le modèle a été évaluée selon quatre dimensions binaires (0/1) :

Fidélité : L'explication reflète-t-elle avec exactitude le message d'entrée et la façon dont il a influencé la prédiction du sentiment du modèle? Les explications qui incluent un contenu hallucinatoire, fabriqué ou sans rapport devraient être notées 0.

Appropriation contextuelle : L'explication montre-t-elle une conscience du contexte culturel, social ou linguistique ? Si elle ne tient pas compte du ton pertinent, du mélange de codes ou des expressions locales, attribuez 0. Les commentaires facultatifs peuvent mettre en évidence des inadéquations culturelles ou linguistiques.

Cohérence logique : L’explication est-elle cohérente en interne et logiquement reliée à l’étiquette de sentiment? Les justifications contradictoires ou illogiques sont notées 0.

Clarité et exhaustivité : L'explication est-elle claire, spécifique et suffisante pour soutenir l'étiquette de sentiment ? Les justifications vagues ou non spécifiées reçoivent 0.

Scoring: 1 = Yes; 0 = No

Remarque : Les annoteurs ont été invités à laisser des commentaires facultatifs lorsqu'ils attribuaient un score de 0, en particulier pour les erreurs culturelles/contextuelles ou les hallucinations.

## A.7.2 Rubrique d'évaluation des données synthétiques

Chaque message contrefactuel généré par GPT-4 a été évalué en utilisant les critères binaires (0/1) suivants:

Fluence : Le message synthétique est-il grammaticalement bien formé et fluide ?

Naturalité : Le message semble-t-il plausible ou susceptible d'avoir été écrit par un utilisateur réel ?

Clarité de l’inversion du sentiment : L’inversion du sentiment (par rapport au message original) est-elle claire et cohérente?

Préservation du sens : En dehors du sentiment, le sens/le sujet principal du message original reste-t-il intact ? Les grands décalages sémantiques reçoivent 0.

Scoring: 1 = Yes; 0 = No

Les annotateurs étaient encouragés à signaler les exemples particulièrement bons ou mauvais, surtout lorsque le ton, la fluidité ou l'ancrage culturel étaient notablement décalés.

## A.8 Taxonomie de la transformation de sentiment

Pour guider la génération contre-factuelle, nous organisons les modifications modifiant le sentiment dans les types de transformation suivants:

p16-01.png

Tableau 12 : Taxonomie des transformations altérant le sentiment utilisées dans la génération contrefactuelle.

p16-02.png

Figure 3 : Répartition des composantes de transformation utilisées pour générer des exemples contrefactuels. La plupart des retournements de sentiments impliquent des substitutions de mots-clés ou de phrases, suivies de changements de ton, de manipulation des emojis et de négation. Les transformations moins fréquentes comprennent les ajustements d'intention, de valence et d'intensité.

## A.9 Résultats des expériences de synthèse

## A.9.1 Cohérence des composantes

p17-01.png

Tableau 13: Exemples de notre expérience synthétique montrant une sensibilité et une cohérence variées des composants LLM dans la manipulation des expressions du rire.

## A.9.2 Ce qui a bien fonctionné

p17-02.png

Tableau 14 : Exemples tirés de notre expérience synthétique montrant des retournements de sentiment réussis et une justification claire.

p18-01.png

Tableau 15 : Exemples tirés de notre expérience synthétique montrant des inversions de sentiment moins efficaces.

## A.10 Explication du modèle Qualité, fiabilité et couverture

p18-02.png

Tableau 16 : Scores de qualité d'explication par ensemble de données et modèle selon quatre dimensions.

p18-03.png

Tableau 17 : Confiance et couverture moyennes des modèles pour l'or et les ensembles synthétiques.
