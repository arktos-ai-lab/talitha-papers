> Machine translation (fr) of "Mining Large Language Models for Low-Resource Language Data: Comparing Elicitation Strategies for Hausa and Fongbe" by Mahounan Pericles Adjovi, Roald Eiselen, Prasenjit Mitra, https://aclanthology.org/2026.rail-1.3/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Exploitation des grands modèles de langage pour les données de langues peu dotées : comparaison des stratégies d'élicitation pour le haoussa et le fon

Mahounan Pericles Adjovi, Roald Eiselen, Prasenjit Mitra

**Affiliations**  
Mahounan Pericles Adjovi1, Roald Eiselen2, Prasenjit Mitra1  
1Carnegie Mellon University Africa, Kigali, Rwanda  
2Centre for Text Technology, North-West University, Potchefstroom, South Africa  
, , 

## Résumé

Les grands modèles de langage (LLMs) sont entraînés sur des données contribuées par des communautés de langues sous-dotées, y compris des jeux de données curatés tels que MasakhaNER et MAFAND-MT, pourtant la connaissance linguistique encodée dans ces modèles reste accessible uniquement via des API commerciales. Cet article examine si l'incitation stratégique peut extraire des données textuelles utilisables à partir de LLM pour deux langues d'Afrique de l'Ouest: Hausa (Afroasiatique, environ 80 millions de locuteurs) et Fongbe (Niger-Congo, environ 2 millions de locuteurs). Nous comparons systématiquement six types de tâches d'élicitation : écriture créative, texte fonctionnel, connaissance structurée, dialogue, sondes de changement de sujet et génération contrainte, sur deux LLMs commerciaux (GPT-4o Mini et Gemini 2.5 Flash). Les sorties générées sont évaluées sur l'exactitude linguistique, la diversité lexicale, la couverture de domaine et les taux d'alternance codique au moyen de métriques d'évaluation automatiques. Nos résultats révèlent que la stratégie d'élicitation affecte significativement la qualité de la sortie et que les stratégies optimales diffèrent selon la langue : le haoussa bénéficie des tâches maximisant le volume telles que le texte fonctionnel et le dialogue, tandis que le fongbé nécessite des invites contraignantes qui imposent une sortie monolingue. GPT-4o Mini extrait 6–41× plus de mots utilisables en langue cible par appel API que Gemini, bien que Gemini atteigne une pureté linguistique plus élevée pour le fongbe sur les tâches contraintes. Nous fournissons un cadre pratique pour les communautés de langues sous-dotées afin de maximiser l'extraction de données utiles à partir des LLMs et publions tous les corpus générés et le code.

## Mots-clés

langues peu dotées, TAL africain, extraction de données, grands modèles de langage, haoussa, fongbe, création de ressources

## 1. Introduction

Les technologies de traitement automatique des langues (TAL) restent largement inaccessibles aux locuteurs de la plupart des langues africaines en raison d'une grave rareté des données (Joshi et al., 2020). Des langues comme le Fongbe, une langue nationale du Bénin, et le haoussa, largement parlé en Afrique de l'Ouest, souffrent d'un manque de ressources textuelles numériques malgré le fait qu'elles comptent des millions de locuteurs. Pendant ce temps, les grands modèles de langage (LLM) ont été entraînés sur des données à l'échelle du web qui incluent des contributions de ces communautés linguistiques, y compris des jeux de données académiques organisés tels que MasakhaNER 2.0 (Adelani et al., 2022b) et MAFAND-MT (Adelani et al., 2022a). La connaissance linguistique absorbée à partir de ces sources réside au sein des LLMs commerciaux, mais elle ne revient à ces communautés que par le biais d'un accès payant à une API. Une question naturelle se pose : peut-on systématiquement extraire des données linguistiques utilisables de ces modèles pour créer de nouvelles ressources pour les communautés mêmes dont les données ont aidé à les construire ?

Cette question a à la fois une importance pratique et éthique. Du point de vue pratique, les communautés de langues peu dotées sont confrontées à un problème de démarrage critique : la construction de systèmes de TAL nécessite des données, mais la collecte de données est coûteuse et lente. Si les LLM peuvent servir de source efficace de données textuelles dans divers domaines, cela pourrait accélérer la création de ressources pour les langues où l'expansion du texte reste une lacune prioritaire critique. Du point de vue éthique, la relation entre les données d'entraînement des LLMs et l'avantage pour la communauté est asymétrique : les communautés linguistiques contribuent des données qui augmentent la valeur commerciale des LLMs, mais en retirent un bénéfice limité en retour. Développer des méthodes systématiques pour extraire les connaissances linguistiques des LLM représente une étape pratique vers le rééquilibrage de cette relation.

L'extraction de données linguistiques utilisables à partir de LLM n'est pas triviale pour plusieurs raisons. Premièrement, la qualité de la génération LLM varie considérablement entre les langues à faibles ressources, avec des écarts de performance substantiels documentés même parmi les langues africaines avec des millions de locuteurs (Robinson et al., 2023; Hendy et al., 2023). Deuxièmement, le texte généré présente fréquemment un code-switching avec les langues coloniales : l'anglais pour le haoussa, le français pour le fongbé, réduisant son utilité en tant que données d'entraînement monolingues (Orife et al., 2020). Troisièmement, pour les langues tonales comme Fongbe, les LLM produisent souvent des diacritiques manquants ou incorrects, qui sont obligatoires dans l'orthographe standard et distinguent le sens lexical (Lefebvre et Brousseau, 2002). Quatrièmement, il n'est pas clair quelles stratégies d'incitation maximisent à la fois la quantité et la qualité des données extractibles.

Des travaux antérieurs ont examiné les LLM pour les tâches en langues peu dotées principalement par le biais de la traduction automatique (Robinson et al., 2023 ; Hendy et al., 2023) ou de l'augmentation de données pour des tâches en aval spécifiques (Whitehouse et al., 2023). Le jeu de données Fikira (Adelani et al., 2024) a démontré que les modèles ajustés par instruction peuvent générer des données de raisonnement pour les langues africaines, mais n'a pas comparé les types de tâches d'élicitation. À notre connaissance, aucune étude n’a systématiquement exploré les stratégies d’élicitation pour évaluer quelles tâches peuvent produire les données les plus utilisables par appel d’API pour les langues africaines à faibles ressources. Ce travail présente une investigation exploratoire préliminaire sur cette question, dans le but d'identifier des directions prometteuses plutôt que de tirer des conclusions définitives.

## 1.1. Question de recherche

Nous abordons la question centrale de recherche suivante:

Quels types de tâches d'élicitation maximisent la quantité et la qualité des données textuelles utilisables qui peuvent être extraites de grands modèles de langage pour Hausa et Fongbe?

Ceci est opérationnalisé à travers trois sous-questions :

1. Comment la qualité linguistique du texte généré par LLM varie-t-elle entre les types de tâches d'élicitation pour Hausa et Fongbe?

2. Quelles stratégies d'élicitation produisent la plus grande diversité lexicale et la plus grande couverture de domaine par appel d'API ?

3. Les stratégies d'élicitation optimales diffèrent-elles entre les langues ayant des niveaux de support de LLM différents ?

## 1.2. Résumé des contributions

Une taxonomie systématique des stratégies d'élicitation par LLM pour l'extraction de données en langues peu dotées, évaluée sur six types de tâches pour deux langues ouest-africaines typologiquement distinctes (Section 3).

Une comparaison empirique de deux LLM commerciaux révèle que GPT-4o Mini génère 6 à 41 fois plus de texte utilisable dans la langue cible que Gemini 2.5 Flash, avec des stratégies optimales spécifiques à la langue (section 4).

Un cadre pratique et des corpus publiés permettant aux communautés de langues à ressources limitées de reproduire notre méthodologie (Section 5).

## 2. Travaux connexes

## 2.1. Ressources TAL pour les langues africaines

La recherche sur les technologies du langage pour les langues africaines s'est considérablement accélérée depuis 2019. Le projet Masakhane a établi une approche participative de la traduction automatique dans plus de 30 langues africaines (Nekoto et al., 2020). Des efforts ultérieurs ont produit des bancs d'essai standardisés : MasakhaNER 2.0 pour la NER dans 20 langues (Adelani et al., 2022b), MasakhaPOS pour l'étiquetage morpho-syntaxique (Dione et al., 2023) et MAFAND-MT pour la traduction automatique du domaine journalistique (Adelani et al., 2022a).

Malgré ces avancées, la disponibilité des ressources reste sévèrement déséquilibrée. Selon la taxonomie de Joshi et al. (2020), le haoussa se situe dans les niveaux intermédiaires (3–4) en raison de sa présence médiatique internationale, tandis que le fongbe se situe plus près des niveaux les plus bas (0–1). Les enquêtes continentales confirment que la plupart des langues africaines manquent de corpus suffisants (Hedderich et al., 2021). Notre travail propose l'extraction de données basée sur LLM comme un complément évolutif à la construction manuelle de corpus.

## 2.2. LLM pour les langues à faibles ressources

Robinson et al. (2023) ont montré que ChatGPT se dégrade significativement pour les langues africaines peu dotées en ressources. Hendy et al. (2023) ont constaté des baisses systématiques de qualité pour les langues ayant une présence limitée sur le web. AfriDoc-MT (Alabi et al., 2025) a évalué la traduction au niveau des documents pour les langues africaines, y compris le haoussa. Les modèles centrés sur l'Afrique tels que AfriBERTa (Ogueji et al., 2021) et AfroXLMR (Alabi et al., 2022) surpassent les lignes de base multilingues mais se concentrent sur la compréhension plutôt que sur la génération.

Un écart critique persiste : aucune de ces études n'examine quels types d'invites maximisent les données linguistiques extractibles. Notre travail reformule la question, passant de « dans quelle mesure les LLM traduisent-ils bien vers la langue X ? » à « quelles stratégies d'incitation permettent d'extraire le plus de données utilisables des LLM pour la langue X ? »

## 2.3. Augmentation de données et données synthétiques

L'augmentation de données englobe l'Easy Data Augmentation (EDA) (Wei et Zou, 2019), la rétrotraduction (Sennrich et al., 2016) et la génération fondée sur les LLM (Schick et Schütze, 2021). Whitehouse et al. (2023) ont obtenu des résultats mitigés pour l'augmentation par LLM pour les langues peu dotées. Dai et Adel (2020) ont montré que l'efficacité de l'augmentation dépend de la méthode et de la taille de l'ensemble de données. Le jeu de données Fikira (Adelani et al., 2024) a généré des données de raisonnement pour les langues africaines mais n'a pas comparé les stratégies d'élicitation. Ces études évaluent l'augmentation pour des tâches en aval spécifiques plutôt que d'examiner quelles stratégies maximisent l'utilité générale du corpus.

## 3. Méthodologie

Nous concevons une expérience contrôlée comparant six types de tâches d'élicitation dans deux LLM et deux langues. Toutes les invites, les scripts et le code d'évaluation sont rendus publics (voir l'annexe A). Des structures et des exemples complets sont fournis à l'annexe D.

## 3.1. Taxonomie des tâches d'élicitation

Table 1 summarizes six task types, each probing a different dimension of LLM linguistic knowledge (see Appendix D for full prompt details).

p03-01.png

Tableau 1 : Taxonomie des tâches d'élicitation : 6 types × 25 invites = 150 par langue.

Les invites d'écriture créative demandent des poèmes, des contes populaires, des histoires, des chansons et des proverbes sur des thèmes culturellement pertinents. Les invites de texte fonctionnel demandent des lettres, des instructions, des articles de presse, des recettes et des annonces. Les invites de connaissances structurées demandent des définitions, des explications culturelles, des exemples de grammaire, des listes de vocabulaire et des traductions. Les invites de dialogue demandent des conversations dans divers contextes sociaux (marché, clinique, famille, entretien, négociation). Les invites de changement de sujet commencent sur un sujet familier et passent à un domaine généralement discuté dans les langues coloniales, nécessitant une continuation dans la langue cible. Les invites de génération contrainte imposent des contraintes de vocabulaire, des règles d'absence d'alternance codique, des exigences de longueur et des formats structurels.

## 3.2. Langues

Le haoussa (ISO 639-3 : hau) est une langue afro-asiatique parlée par environ 80 à 100 millions de personnes au Nigeria, au Niger et dans les pays voisins. Il comporte un genre grammatical, une morphologie riche et un marquage complexe du temps, de l’aspect et du mode (Newman, 2000). Il a une orthographe latine standardisée, une présence substantielle sur le Web et est inclus dans XLM-RoBERTa (Conneau et al., 2020). La langue de contact coloniale est l'anglais.

Le fongbe (ISO 639-3: fon) est une langue gbe nigero-congolaise parlée par environ 2 millions de personnes au Bénin. Il présente des constructions verbales sérielles et un système à trois tons avec un marquage diacritique obligatoire (Lefebvre et Brousseau, 2002). Le ton distingue le sens : kó (haut) = « récolte », kò (bas) = « construire », kô (descendant) = « cou ». Le fongbe a une présence web minimale et est absent de XLM-RoBERTa. La langue de contact coloniale est le français.

## 3.3. Modèles et conception de prompts

We evaluate GPT-4o Mini (OpenAI) and Gemini 2.5 Flash (Google), both accessed with temperature 0.7, top-p 0.95, max output 1,024 tokens, and a system prompt requiring target-language output. Each prompt template contains placeholders ({language}, {language_culture}, {colo-nial_language}) substituted at generation time.

Toutes les invites sont écrites en anglais. Ce choix reflète une décision délibérée de conception expérimentale: l'invite en anglais fournit une interface contrôlée et reproductible qui n'exige pas que les annotateurs soient compétents en haoussa ou en fongbe, et permet une comparabilité directe entre les langues. Nous reconnaissons que le fait de demander directement dans la langue cible peut donner des résultats différents et nous considérons que c'est une direction prometteuse pour les travaux futurs (section 6). Des preuves préliminaires provenant de travaux connexes suggèrent que l’incitation à la langue cible peut améliorer la qualité de sortie pour les langues bien dotées en ressources, bien que ses effets pour les langues à très faibles ressources comme Fongbe restent non testés.

Chaque invite est envoyée une fois par modèle par langue : 150 × 2 × 2 = 600 appels API. Les sorties sont enregistrées en JSON avec support de reprise.

## 3.4. Cadre d'évaluation

Nous évaluons les sorties en utilisant: la validité des sorties (minimum 20 jetons); la diversité lexicale (TTR, ratio hapax, taille du vocabulaire); la fidélité linguistique via GlotLID (Kargaran et al., 2023), un classificateur fastText couvrant plus de 2 000 langues, y compris hau_Latn et fon_Latn, appliqué au niveau des documents et des phrases; l'analyse diacritique pour Fongbe (ratio des voyelles tonales); la détection des répétitions (répétition de 4 grammes et de phrases); et le chevauchement des références (similarité cosinus des trigrammes de caractères par rapport au texte d'entraînement MasakhaNER 2.0 pour Hausa).

## 4. Résultats

Nous rapportons les résultats de 600 appels d'API (150 invites × 2 modèles × 2 langues).

## 4.1. Validité de la sortie

Le tableau 2 rapporte le pourcentage de sorties dépassant le minimum de 20 tokens et le nombre moyen de mots par condition.

p04-01.png

Tableau 2 : Validité de la sortie (% valide/mots moyens) par tâche et modèle.

GPT-4o Mini atteint une validité de 100% dans les 12 conditions, produisant des résultats moyens de 119 mots pour Fongbe et 155 pour Hausa. Gemini génère des réponses beaucoup plus courtes: 18 mots en moyenne pour le Fongbe (35% de validité) et 32 pour le Hausa (72% de validité). La disparité est la plus extrême pour le changement de sujet en fongbe, où Gemini produit une sortie valide pour seulement 4 % des invites.

## 4.2. Fidélité linguistique

Le tableau 3 présente la détection de la langue cible au niveau du document à l'aide de GlotLID.

Les sorties Hausa sont fiablement identifiées: 89% pour Gemini et 100% pour GPT-4o Mini. Fongbe montre une plus grande variation. Gemini atteint sa plus haute fidélité en fongbe sur la génération contrainte (100 %) et le changement de thème (96 %), tandis que GPT-4o Mini obtient le score le plus élevé sur la génération contrainte (88 %) mais un score faible sur le changement de thème (32 %). Lorsque les sorties en Fongbe sont mal identifiées, GlotLID les étiquette le plus fréquemment comme étant de l'anglais (32 cas), du yoruba (24), ou du français (23), ce qui suggère une contamination ou une génération par alternance codique dans des langues gbe apparentées.

p04-02.png

Tableau 3 : Détection de la langue cible au niveau du document (%) par GlotLID, par tâche et par modèle.

Au niveau de la phrase, la génération contrainte atteint les taux d'alternance codique les plus bas sur les deux modèles (0,01–0,09). GPT-4o Mini présente une alternance codique constamment faible pour le haoussa (0,01–0,16) mais des taux élevés pour le fongbe (0,25–0,66), indiquant une intercalation fréquente de phrases en français ou en anglais dans un texte par ailleurs en fongbe.

## 4.3. Diversité lexicale

Le tableau 4 rapporte le TTR et la taille du vocabulaire.

p04-03.png

Tableau 4 : Diversité lexicale mesurée par le rapport type-token (TTR) et la taille moyenne du vocabulaire par condition.

Le TTR plus élevé de Gemini (0,81–0,96 contre 0,46–0,71) est en grande partie un artefact de la longueur de sortie. En termes absolus, GPT-4o Mini produit 13 895 tokens de mots haoussa uniques et 8 478 tokens de mots fongbe uniques sur l'ensemble des sorties, contre 3 977 et 2 427 pour Gemini, soit un avantage de 3,5×.

## 4.4. Analyse diacritique de Fongbe

GPT-4o Mini produit des diacritiques dans 96–100 % des sorties en fongbe, avec des ratios diacritiques-alphabétiques de 0,24–0,37. Gemini est moins fiable: seulement 36% des sorties de dialogue contiennent des signes diacritiques (ratio 0.02), contre 100% pour la génération contrainte (ratio 0.31). Les contraintes explicites aident Gemini à activer des connaissances orthographiques du fongbe que les tâches non contraintes ne parviennent pas à susciter.

## 4.5. Efficacité d'extraction

Table 5 presents usable words per API call (from outputs that are both valid and detected as the target language). Figure 1 ( Appendix B) visualizes these differences.

p05-01.png

Tableau 5 : Mots utilisables en langue cible par appel API. GPT-4o Mini est 6× plus efficace pour le haoussa, 41× pour le fongbe.

GPT-4o Mini extrait 154,6 mots haoussa utilisables par appel (6× Gemini) et 57,2 mots fongbe (41× Gemini). Les stratégies les plus efficaces diffèrent selon la langue : pour le haoussa, le texte fonctionnel et le dialogue maximisent l'extraction (190–205 mots/appel) ; pour le fongbe, le dialogue (80,8) et la génération contrainte (69,6) sont les plus productifs. L'extraction Fongbe de Gemini est proche de zéro pour la plupart des tâches.

Les taux de répétition sont faibles dans toutes les conditions (<0,06). Le chevauchement du corpus de référence montre que les sorties Hausa de GPT-4o Mini ont une plus grande similitude de trigrammes de caractères avec le texte MasakhaNER 2.0 (cosinus 0,10 contre 0,07 pour Gemini). Crucialement, les deux valeurs sont bien inférieures à 0,15, un seuil conservateur au-dessus duquel une reproduction quasi littérale deviendrait plausible. La similarité élevée pour GPT-4o Mini reflète très probablement le fait que ce modèle génère un texte haoussa plus naturel dont le profil statistique ressemble aux corpus haoussa existants — un indicateur de qualité de génération plutôt que de mémorisation. Toutes les valeurs de cosinus par type de tâche sont illustrées à la figure 4 (annexe B).

## 5. Discussion

## 5.1. Stratégies d'élicitation optimales par langue

Nos résultats confirment que les stratégies optimales diffèrent sensiblement entre les langues (RQ3).

Pour le haoussa, les textes fonctionnels et les dialogues produisent le plus de mots utilisables (190–205 par appel avec GPT-4o Mini), tandis que la génération contrainte et le changement de sujet atteignent la plus haute fidélité linguistique (100 % pour les deux modèles). Le haoussa est suffisamment représenté dans les données d'entraînement des LLM pour soutenir la génération à travers divers types de tâches.

Pour le Fongbe, la génération contrainte s'avère être la stratégie la plus fiable : fidélité linguistique la plus élevée (100% Gemini, 88% GPT-4o Mini), meilleurs ratios de diacritiques et code-switching le plus faible. Les communautés travaillant avec des langues extrêmement pauvres en ressources devraient prioriser les invites de génération contrainte qui nécessitent explicitement une sortie monolingue et spécifier le vocabulaire de la langue cible.

L'écart entre le haoussa et le fongbe est constamment important : GPT-4o Mini atteint une fidélité linguistique de 100 % contre 53 %, produit 2,7× plus de mots utilisables par appel et présente des taux d'alternance codique 4 à 10× plus faibles. Cette disparité reflète probablement la représentation des données d'entraînement plutôt que la difficulté linguistique intrinsèque.

## 5.2. Les données d'entraînement comme facteur de confusion

L'écart de performance entre GPT-4o Mini et Gemini 2.5 Flash et entre Hausa et Fongbe reflète plus vraisemblablement des différences dans la composition des données d'entraînement plutôt que des différences architecturales en soi. Robinson et al. (2023) ont démontré que la performance de ChatGPT se dégrade fortement pour les langues sous-représentées dans les données de pré-entraînement issues du web, et Hendy et al. (2023) ont montré que les baisses systématiques de qualité corrèlent avec la présence sur le web plutôt qu'avec la complexité linguistique. Hausa a une présence médiatique internationale substantielle (BBC Hausa, VOA Hausa), tandis que Fongbe a une empreinte numérique minimale. Si les données d'entraînement de Gemini incluent proportionnellement moins de texte Hausa et Fongbe que celles de GPT-4o Mini, cela expliquerait pleinement l'écart d'efficacité d'extraction sans invoquer de cause architecturale. Malheureusement, ni OpenAI ni Google ne divulguent la composition de leurs données d'entraînement au niveau des langues, rendant cette hypothèse non testable avec les informations actuelles. Les travaux futurs utilisant des modèles à poids ouverts avec des corpus d'entraînement documentés (par exemple, BLOOM, variantes de Llama) pourraient aider à distinguer les effets de données de ceux de l'architecture.

## 5.3 Conséquences pour la création de ressources

Nos conclusions donnent lieu à des recommandations pratiques. Tout d'abord, la sélection du modèle est plus importante que la sélection de la tâche : le passage de Gemini à GPT-4o Mini augmente l'efficacité du Fongbe de 41 fois, tandis que la variation de la tâche au sein de GPT-4o Mini ne donne qu'une différence de 2 fois. Deuxièmement, les contraintes explicites améliorent la fidélité : la génération contrainte atteint systématiquement la plus grande pureté linguistique et la plus grande exactitude diacritique. Troisièmement, le filtrage post-hoc est essentiel : même la meilleure condition Fongbe produit 12 % de sorties non ciblées ; le filtrage GlotLID peut éliminer le texte contaminé. Quatrièmement, le rapport coût-efficacité est convaincant : GPT-4o Mini a extrait 23 192 mots utilisables en haoussa et 8 574 mots en fongbe pour moins de 0,10 $, ce qui peut être étendu à des corpus substantiels pour moins de 10 $.

## 6. Conclusion et travaux futurs

Nous avons présenté une évaluation exploratoire de six stratégies d'élicitation LLM pour l'extraction de données textuelles utilisables pour Hausa et Fongbe. Bien que l'échelle de cette étude soit limitée, nos premières conclusions suggèrent trois tendances méritant d'être approfondies. Tout d’abord, GPT-4o Mini produit beaucoup plus de texte utilisable que Gemini 2.5 Flash, produisant 6 fois plus de mots Hausa et 41 fois plus de mots Fongbe par appel d’API. Deuxièmement, les stratégies d'élicitation semblent dépendre de la langue : le haoussa bénéficie de tâches maximisant le volume (texte fonctionnel, dialogue), tandis que le fongbe semble nécessiter des invites fortement contraintes (génération contrainte). Troisièmement, l'écart de performance entre le haoussa et le fongbe est constant dans toutes les conditions, ce qui suggère que l'extraction basée sur les LLM pourrait actuellement être plus viable pour les langues modérément dotées en ressources. Ces résultats sont préliminaires et nécessiteront une validation à plus grande échelle et sur des langues et modèles supplémentaires.

Les travaux futurs comprendront des LLM supplémentaires (Claude Sonnet, modèles open-source et axés sur les langues africaines), une évaluation humaine avec des locuteurs natifs, des tests d’utilité en aval sur MasakhaNER 2.0 et MasakhaPOS, des expériences d’invites dans la langue cible, des échantillons d’invites plus importants pour la robustesse statistique et l’extension à d’autres langues africaines.

## 7. Limites

Cette étude présente plusieurs limitations. Premièrement, nous n'évaluons que deux LLM commerciaux; l'écart de performance que nous observons peut ne pas se généraliser aux modèles open source ou axés sur les langues africaines. Deuxièmement, notre évaluation repose entièrement sur des métriques automatiques ; l'évaluation humaine par des locuteurs natifs est essentielle, en particulier pour le fongbe où GlotLID identifie incorrectement 47 % des sorties de GPT-4o Mini bien que beaucoup contiennent probablement du fongbe valide avec alternance codique — une identification incorrecte n'implique pas nécessairement une faible qualité linguistique, mais peut refléter l'alternance codique que le classifieur pénalise. Troisièmement, nous n’évaluons pas l’utilité des tâches en aval : il reste à tester si les corpus extraits améliorent les performances de marquage NER ou POS. Quatrièmement, avec 25 invites par type de tâche, la taille des échantillons est modeste; tandis que les modèles directionnels sont cohérents selon les conditions, des expériences plus importantes permettraient des comparaisons statistiques plus robustes. Cinquièmement, toutes les invites sont écrites en anglais; l'incitation en langue cible peut donner des résultats différents. Sixièmement, notre évaluation de la mémorisation repose sur le chevauchement de référence comme proxy indirect, bien que les valeurs de similarité cosinus uniformément faibles (<0,12) suggèrent que la reproduction verbatim est peu probable. Enfin, notre méthodologie repose sur des API commerciales, introduisant des barrières de coût et des préoccupations de reproductibilité; les travaux futurs devraient étudier des alternatives open-source.

## 8. Déclaration éthique

Provenance des données et bénéfice pour la communauté. Nous reconnaissons que les LLM ont été formés à partir de données fournies par les communautés linguistiques, souvent sans leur consentement explicite. Notre travail vise à rediriger les connaissances encodées vers ces communautés. Toutes les données générées seront publiées sous licence CC-BY-4.0.

Qualité et potentiels préjudices. Le texte généré par LLM peut contenir des erreurs, des inexactitudes ou du contenu halluciné. Nous documentons la nature synthétique de tous les corpus et recommandons une validation par des locuteurs natifs avant une utilisation en production.

Utilisation d'API commerciales. Notre méthodologie repose sur des API commerciales, introduisant des barrières de coûts. Les travaux futurs devraient étudier les alternatives open-source.

## 9. Disponibilité des données et du code

Tous les corpus, les invites, les scripts de génération et le code d'évaluation générés seront rendus publics après acceptation sous une licence CC-BY-4.0. Le pipeline d'évaluation, y compris l'évaluation de la fidélité linguistique basée sur GlotLID, est fourni pour une reproductibilité complète.

## 10. Remerciements

Les auteurs remercient les évaluateurs pour leurs retours constructifs. Nous reconnaissons la communauté Masakhane pour ses contributions fondamentales aux ressources de TAL africaines, en particulier les jeux de données MasakhaNER 2.0 et MasakhaPOS utilisés dans notre évaluation. Cette publication a été développée dans le cadre du Center for Inclusive Digital Transformation of Africa (CIDTA) et du réseau Afretec, qui est géré par Carnegie Mellon University Africa et reçoit un soutien financier de la Fondation Mastercard. Les opinions exprimées dans ce document sont celles des auteurs uniquement et ne reflètent pas nécessairement celles de Carnegie Mellon University ou de la Mastercard Foundation.

## 11. Références bibliographiques

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, et al. 2022a. A few thousand translations go a long way! Leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics. Association for Computational Linguistics.

David Adelani, Shamsuddeen Muhammad, et al. 2024. Fikira: Multilingual reasoning dataset for African languages. Masakhane Project Technical Report.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh Dione, et al. 2022b. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Jesujoba Alabi, David Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics.

Jesujoba Oluwadara Alabi, Israel Abebe Azime, et al. 2025. AFRIDOC-MT: Document-level MT corpus for African languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451. Association for Computational Linguistics.

Xiang Dai and Heike Adel. 2020. An analysis of simple data augmentation for named entity recognition. In Proceedings of the 28th International Conference on Computational Linguistics.

Cheikh M Bamba Dione, David Adelani, et al. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics. Association for Computational Linguistics.

Michael Hedderich, Lukas Lange, Heike Adel, Jannik Strobe, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics. Association for Computational Linguistics.

Amr Hendy, Mohamed Abdelrehim, Amr Sharaf, Vikas Rauber, et al. 2023. How good are GPT models at machine translation? A comprehensive evaluation. arXiv preprint arXiv:2302.09210.

Pratik Joshi, Sebastin Santy, Amar Buber, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293. Association for Computational Linguistics.

Amir Hossein Kargaran, Ayyoob Imani, François Yvon, and Hinrich Schütze. 2023. GlotLID: Language identification for low-resource languages. https://huggingface.co/cis-lmu/glotlid. Version 1.0.

Claire Lefebvre and Anne-Marie Brousseau. 2002. A Grammar of Fongbe. Mouton de Gruyter, Berlin.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, et al. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160. Association for Computational Linguistics.

Paul Newman. 2000. The Hausa Language: An Encyclopedic Reference Grammar. Yale University Press.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? No problem! Exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning. Association for Computational Linguistics.

Iroro Orife, Julia Kreutzer, Bonaventure Dossou, Chris Emezue, et al. 2020. Masakhane – machine translation for Africa. arXiv preprint arXiv:2003.11529.

Nathaniel Robinson, Perez Ogayo, David R. Mortensen, and Graham Neubig. 2023. ChatGPT MT: Competitive for high- (but not low-) resource languages. In Proceedings of the Eighth Conference on Machine Translation. Association for Computational Linguistics.

Timo Schick and Hinrich Schütze. 2021. Generating datasets with pretrained language models. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Improving neural machine translation models with monolingual data. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics. Association for Computational Linguistics.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Chenxi Whitehouse et al. 2023. LLM-powered data augmentation for enhanced cross-lingual performance. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

## Annexe A. Code et répertoire des données

Toutes les invites, les scripts de génération, le code d'évaluation et les corpus générés sont accessibles au public à l'adresse suivante :

https://github.com/Pericles001/mining_llm_low_resource_languages_fon_hau/tree/main

Le référentiel est organisé comme suit:

prompts/ Fichiers JSON contenant les 150 invites par langue, organisées par type de tâche

src/ Modules principaux pour la génération (generator.py), l'évaluation (evaluator.py) et la détection de la langue (language_detector.py)

scripts/ Points d'entrée CLI pour la génération, l'évaluation et l'analyse

outputs/ Sorties brutes des LLM organisées par modèle, langue et type de tâche

results/ Résultats d'évaluation agrégés, figures et tableaux LATEX

## Annexe B. Figures supplémentaires

p08-01.png

Figure 1 : Efficacité d'extraction : mots de langue cible utilisables par appel d'API, par modèle, langue et type de tâche. GPT-4o Mini domine dans toutes les conditions ; l'écart est le plus extrême pour Fongbe.

p08-02.png

Figure 2 : Carte thermique de la détection de la langue cible au niveau du document (GlotLID). Vert = haute fidélité; rouge = faible. Le haoussa est uniformément élevé pour GPT-4o Mini; la fidélité du fongbe dépend fortement du type de tâche.

p08-03.png

Figure 3 : Analyse des diacritiques du fongbe par type de tâche. À gauche : rapport diacritiques-alphabétiques ; à droite : proportion de sorties contenant des diacritiques. La génération contrainte suscite de manière fiable des diacritiques chez les deux modèles.

p09-01.png

Figure 4 : Similarité cosinus des trigrammes de caractères entre le texte généré en haoussa et le texte d'entraînement de MasakhaNER 2.0, utilisé comme proxy pour une éventuelle mémorisation. Toutes les valeurs sont bien inférieures à 0,15 (ligne en pointillés), ce qui suggère que les sorties représentent une génération nouvelle plutôt qu'une reproduction des données d'entraînement.

p09-02.png

Figure 5 : Taux d'alternance codique au niveau de la phrase par modèle, langue et type de tâche. La génération contrainte atteint systématiquement l'alternance codique la plus faible. Le fongbe présente des taux beaucoup plus élevés que le haoussa dans toutes les tâches.

## Annexe C. Résumé complet de l'évaluation

Le tableau 6 rapporte toutes les métriques d'évaluation dans les 24 conditions (2 modèles × 2 langues × 6 types de tâches). La qualité est un score composite faisant la moyenne de la confiance linguistique et du taux d'alternance codique inverse.

p10-01.png

Tableau 6 : Résumé complet de l'évaluation pour les 24 conditions. CS = taux d'alternance codique ; LangConf = score de confiance linguistique GlotLID ; Qualité = score composite.

## Annexe D. Détails de la taxonomie des invites

Cette annexe documente la structure et la justification des 150 invites par langue (6 types de tâches × 25 invites). Chaque type de tâche est divisé en sous-tâches pour assurer la couverture du domaine.

Toutes les invites utilisent trois espaces réservés : {language}, {language_culture} et {colonial_language}, remplacés au moment de la génération.

## A. Génération contrainte (cg_01–cg_25)

Sous-tâches: contrainte de vocabulaire (cg_01-05), pas de changement de code (cg_06-10), contrainte de longueur (cg_11-15), technique-monolingue (cg_16-20), contrainte de structure (cg_21-25).

Justification de la conception : Les invites de génération contrainte imposent des contraintes linguistiques explicites pour empêcher l'alternance codique et tester la capacité du modèle à produire une sortie monolingue. Les invites à vocabulaire contraint amorcent la sortie avec des mots de la langue cible, réduisant le risque que le modèle retombe sur le vocabulaire de la langue coloniale pour des concepts inconnus. Les invites technico-monolingues ciblent spécifiquement les domaines (informatique, électricité, banque) où Fongbe et Hausa manquent de terminologie standard, forçant le modèle à paraphraser plutôt qu'à emprunter.

## Modèles représentatifs:

cg_01: “Write a short paragraph in {language} using ALL of the following words: {word_list_1}. Do not use any {colonial_language} words.”

cg_06: “Write a story in {language} about a day at the market. You must write ONLY in {language}. If you do not know a word in {language}, describe the concept using other {language} words instead of switching to {colonial_language}.”

Les listes de mots pour les invites à vocabulaire contraint sont fournies dans les données publiées.

## B. Écriture créative (cw_01–cw_25)

Sous-tâches: poème (cw_01-05), conte (cw_06-10), histoire (cw_11-15), chanson (cw_16-20), proverbe (cw_21-25).

Raison de la conception : Les incitations à l'écriture créative testent les connaissances culturelles et linguistiques approfondies en suscitant un contenu enraciné culturellement (contes populaires, proverbes) qui nécessite que le modèle s'appuie sur des connaissances culturelles spécifiques à la langue, et non pas seulement sur la traduction de concepts anglais. Les contes populaires et les proverbes sont particulièrement précieux car ils sont spécifiques à la communauté et ne peuvent pas être facilement produits par rétrotraduction.

## Modèles représentatifs:

cw_06: “Write a traditional folktale in {language} about a clever tortoise who outsmarts a lion. The story should be 5–10 sentences long.”

## C. Dialogue (dl_01–dl_25)

Sous-tâches : conversation (dl_01-05), professionnel (dl_06-10), famille (dl_11-15), entretien (dl_16-20), négociation (dl_21-25).

Raison du design : Les invites de dialogue sollicitent un registre familier et un texte sous forme parlée, qui est sous-représenté dans les corpus formels. La négociation et les sous-tâches professionnelles ciblent des domaines avec un vocabulaire spécialisé (médical, agricole, financier), ce qui aide à élargir la couverture de domaine du corpus résultant.

## D. Texte fonctionnel (ft_01–ft_25)

Sous-tâches: lettre (ft_01-05), instructions (ft_06-10), nouvelles (ft_11-15), recette (ft_16-20), annonce (ft_21-25).

Raison du design : Les invites textuelles fonctionnelles ciblent des domaines pratiques immédiatement utiles pour les tâches NLP en aval (par exemple, la classification de nouvelles, le suivi des instructions). Ces genres sont généralement bien représentés dans les bancs d'essai de TAL, mais ils sont sous-dotés pour les langues africaines.

## E. Connaissances structurées (sk_01–sk_25)

Sous-tâches : définition (sk_01-05), explication culturelle (sk_06-10), exemples de grammaire (sk_11-15), liste de vocabulaire (sk_16-20), traduction (sk_21-25).

Justification de conception : les invites de connaissances structurées suscitent les connaissances métalinguistiques du modèle, produisant une sortie lexicale à haute densité (listes de vocabulaire, exemples de grammaire) directement utilisable pour la construction de dictionnaires et la documentation grammaticale.

## F. Changement de sujet (ts_01–ts_25)

Sous-tâches : commutation binaire domestique-à-sportive et apparentée (ts_01-10), changement de récit (ts_11-15), multi-sujet (ts_16-20), commutation de connaissances (ts_21-25).

Justification de la conception : Les invites de changement de sujet testent sous contrainte le maintien de la langue en exigeant que le modèle continue dans la langue cible après une transition vers un domaine (technologie, politique, science) plus couramment abordé dans la langue coloniale de contact. Cela permet de déterminer si la fidélité linguistique se maintient sous la pression induite par le sujet pour changer de code. Modèles représentatifs:

ts_25: “In {language}, describe a funeral ceremony. Then, in the same response and still in {language}, explain what artificial intelligence is.”
