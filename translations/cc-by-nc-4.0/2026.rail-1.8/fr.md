> Machine translation (fr) of "From Script to Semantics: Prompting Strategies for African NLI" by Anuj Tiwari, Terry Oko-odion, Hannah Nwokocha, https://aclanthology.org/2026.rail-1.8/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## De l’écriture à la sémantique : Stratégies d’incitation pour la NLI africaine

Anuj Tiwari, Terry Oko-odion, Hannah Nwokocha

**Affiliations**  
Anuj Tiwari1, Terry Oko-odion2, Hannah Nwokocha3  
Noida Institute of Engineering and Technology1, ML Collective1,2,3  
India1, Nigeria2,3  
, , 

## Résumé

Les grands modèles de langage (LLM) sont de plus en plus évalués dans des contextes multilingues, mais leur comportement d'inférence dans les langues africaines à faibles ressources reste sous-exploré, en particulier en guidage pur sans ajustement fin. Nous présentons une étude systématique des stratégies d'incitation pour l'inférence en langage naturel (NLI) en swahili, yoruba et haoussa en utilisant le benchmark AfriXNLI. Nous évaluons cinq stratégies de guidage : Référence (zero-shot), Sensible au système d'écriture, Spécifique à la langue, Contrastive et Auto-traduction d'étiquettes natives (NL-STP) sur deux modèles à poids ouverts de taille moyenne (Llama3.2-3B et Gemma3-4B). Pour isoler l'effet de la conception du guidage, l'effet des exemples few-shot et du raisonnement par chaîne de pensée est éliminé dans notre étude. Nous constatons une différence significative de performance par classe entre les stratégies avec un effondrement important de la classe neutre et un biais de prédiction élevé dans certaines configurations. Le prompting contrastif s'avère être la stratégie la plus fiable et la plus améliorée de manière constante sur les langues et les modèles, avec un meilleur équilibre du comportement des classes et un gain global d'exactitude. Notamment, des prompts bien construits sont suffisants pour surpasser des baselines plus puissants fournis avec des prompts few-shot et des prompts Chain-of-Thought. Nous avons constaté que la formulation des prompts est essentielle pour la NLI multilingue avec des langues peu dotées et que la structuration des décisions consciente de la langue peut être utilisée pour améliorer significativement la robustesse dans des contextes à faibles ressources.

## Mots-clés

TAL africain, Inférence en langage naturel, Ingénierie de guidage, Langues africaines à faibles ressources

## 1. Introduction

Les grands modèles linguistiques (LLM) ont montré une grande efficacité dans l'exécution de la plupart des tâches de compréhension du langage naturel, cependant, leurs performances dans des conditions multilingues à faibles ressources ont été sous-caractérisées. Plus précisément, l'inférence du langage naturel (NLI) est l'une des tâches fondamentales qui peuvent être utilisées pour évaluer le raisonnement et la compréhension sémantique et a été le plus souvent étudiée dans les langues à ressources élevées. Dans la plupart des langues africaines, telles que le swahili, le yoruba et le haoussa, il n'existe encore que des études systématiques limitées du comportement des LLM sous des régimes de pure invitation. Des recherches récentes sur l'incitation ont démontré que la performance peut être très sensible à la formulation de l'incitation, à la structure de l'instruction et à l'échafaudage de raisonnement. Néanmoins, la majorité des travaux de recherche se concentrent sur l'apprentissage few-shot ou le guidage par chaîne de pensée (CoT) et n'accordent pas beaucoup d'attention à l'impact de guidages zero-shot soigneusement conçus uniquement sur le comportement du modèle. Ce problème de différence est particulièrement applicable dans les contextes à ressources limitées, où les démonstrations soignées, le réglage fin à grande échelle ou les plans de raisonnement prohibitifs sur le plan computationnel peuvent ne pas être praticables.

Dans cet article, nous avons une étude contrôlée des techniques d'incitation de NLI multilingue dans le benchmark AfriXNLI (Community, 2024) du swahili, du yoruba et du haoussa. Nous appliquons cinq méthodes d'incitation, y compris la référence (zero-shot), l'incitation sensible au système d'écriture, l'incitation spécifique à la langue, l'incitation contrastive et l'incitation par auto-traduction d'étiquettes natives (NL-STP), à deux LLM ouverts de taille moyenne (Llama3.2-3B et Gemma3-4B). Nous ne nous intéressons pas aux performances de pointe, mais nous nous intéressons à la détermination de l'effet de la structure de l'invite sur le comportement des classes, leur robustesse et leur prévisibilité dans des environnements à faibles ressources.

Les questions de recherche qui guident notre étude sont les suivantes:

RQ1 : Quel est l'effet de la conception de l'incitation sur le comportement d'inférence par classe dans les langues africaines à faibles ressources dans ces conditions ?

RQ2: Les stratégies d'incitation conscientes et contrastives sont-elles utiles pour réduire les biais de prédiction et l'effondrement des classes neutres dans la NLI multilingue?

RQ3 : Des incitations mieux structurées sont-elles supérieures à des références plus puissantes, augmentées d'exemples few-shot et de raisonnement par chaîne de pensée dans un contexte de ressources limitées ?

Grâce à une évaluation systématique et une analyse détaillée par classe, nous démontrons que la formulation des prompts influence significativement la dynamique d'inférence, modifiant souvent les distributions de prédiction et la stabilité entre les langues. L'incitation contrastée est la stratégie qui a été évaluée comme la plus cohérente et la plus puissante car elle améliore l'équilibre au sein des classes d'implication, de contradiction et de neutre. Nos résultats démontrent l'importance de la conception de prompts sensibles à la langue pour faire des inférences solides dans un contexte multilingue, en particulier dans des contextes africains à faibles ressources.

## 2. Travaux connexes

## 2.1. Référentiels linguistiques africains et évaluation multilingue

Les récentes évaluations à grande échelle ont mis en évidence des écarts de performance persistants entre les langues africaines et les langues bien dotées en ressources dans les grands modèles de langage. IrokoBench (Adelani et al., 2025) présente des suites d’évaluation comprenant AfriXNLI, AfriMGSM et AfriMMLU dans 17 langues africaines et a montré une dégradation significative par rapport à l’anglais avec des différences allant jusqu’à 45 points entre les tâches et les langues. De même, AfroBench (Ojo et al., 2025) compare 64 langues d'Afrique sur 15 tâches et démontre que les modèles propriétaires sont beaucoup plus performants que les modèles ouverts sur les tâches, et les LLMs prompts tendent à être moins performants que les systèmes supervisés comme AfroXLMR (Belay et al., 2025) et AfriTeVa (Jude Ogundepo et al., 2023) dans les situations où des données supervisées existent.

Bien que ces benchmarks permettent une comparaison des performances de manière générale, ils n'étudient pas systématiquement la conception de l'invite, comme le cadrage des instructions, la sémantique des étiquettes ou l'ancrage culturel, avec un petit nombre de modèles d'invite. Par conséquent, le rôle de la structure de l'invite est devenu un domaine peu étudié dans le raisonnement multilingue.

## 2.2. Incitation dans les situations interlingues à faibles ressources.

Il a été démontré que l'incitation rivalise avec l'adaptation des paramètres dans certains scénarios à faibles ressources. Des études interlingues few-shot démontrent que l'incitation directe dans la langue ou les pipelines traduire-puis-inciter peuvent égaler ou surpasser l'ajustement fin adaptatif à la langue dans plusieurs tâches (Toukmaji, 2024). Le versionnement linguistique dans les méthodes d'incitation indique également que la capacité à induire des compétences peut être améliorée sans mettre à jour le modèle. (Nguyen et al., 2024).

Les travaux des modèles orientés africains, y compris Lugha-LLaMA et InkubaLM, montrent que la couverture de la langue et la ponctualité peuvent conduire à des gains de performance ((Buzaaba et al., 2025), (Tonja et al., 2024)). Néanmoins, dans la majorité des cas, la structure temporelle n'est pas considérée comme une variable expérimentale; il s'agit plutôt d'un cadre d'évaluation fixe.

## 2.3. Incitations culturelles et adaptées aux scripts

Les ensembles de données NLP africains impliquent fréquemment une sémantique culturellement ancrée, une variation orthographique et un mélange de codes. Des ressources telles que MasakhaNEWS (Adelani et al., 2023) et AfriSenti (Muhammad et al., 2023) démontrent que les démonstrations en langue locale peuvent récupérer les performances dans les tâches de classification, mais elles n'analysent pas systématiquement les sémantiques des étiquettes natives ou le cadrage des tâches localisé culturellement.

Dans les processus de raisonnement multilingues, la sensibilité à l'orthographe et à l'écriture n'est pas bien étudiée. Même si certaines études indiquent l'utilisation d'invites orthographiquement explicites pour aider à des tâches telles que la restauration des signes diacritiques (Ojo et al., 2025), l'invite consciente de l'écriture et de la structure de décision n'a pas été utilisée dans les NLI africains.

## 3. Stratégies d'incitation

Nous évaluons cinq stratégies d’incitation zéro-shot conçues pour varier systématiquement les bases linguistiques et la structure de décision tout en gardant la formulation de la tâche constante. Toutes les stratégies nécessitent que le modèle produise exactement une étiquette anglaise (entailment, contradiction ou neutral) sans explications. Les modèles de prompts complets sont fournis en Annexe. Notamment, toutes les stratégies ne dépendent pas de démonstrations few-shot ni de raisonnement par chaîne de pensée (CoT). Nous espérons évaluer l'effet du prompt seul.

## 3.1 Invitation à la ligne de base (Zero-Shot)

La prémisse et l'hypothèse sont présentées directement à travers l'invite de base et demandent au modèle de décider sur l'une des trois étiquettes NLI. La description de la tâche est très minimaliste et impartiale, présentant les étiquettes disponibles sans aide linguistique ou interprétative supplémentaire. Cette formulation sert de scénario de contrôle et toutes les lignes directrices structurées d'incitation sont comparées à ce scénario.

## 3.2. Invites spécifiques à la langue

L’incitation spécifique à la langue est une forme explicite de raisonnement, qui place le processus dans le contexte culturel et pragmatique de la langue cible. Le modèle sera invité à lire les phrases comme un locuteur natif anglais, en employant des conceptions du quotidien plutôt qu'une déduction logique systématique. L'indication met l'accent sur :

Arguments comme dans la parole ordinaire,

En tenant compte de ce qu'un locuteur ordinaire lui-même intuiterait,

L'utilisation du sens commun général et du sens pratique qui est spécifique à la langue.

Les règles de décision sont déterminées en utilisant des termes selon lesquels un locuteur natif accepterait, rejetterait ou serait incertain face à la prémisse. Il s'agit d'une méthode exploratoire pour savoir si un raisonnement ancré culturellement et linguistiquement peut favoriser l'appariement sémantique et empêcher la surinterprétation d'un raisonnement logique peu naturel.

## 3.3 Incitation par contraste

Les invites contrastives organisent le processus de décision pour que les trois interprétations possibles soient clairement énoncées, puis le modèle en choisit une. Lorsque vous comparez deux éléments, l'invite ne le demande pas directement ; au lieu de cela, elle dirige le modèle pour faire une comparaison :

Vrai ou faux de la prémisse, de l'hypothèse.

Que cela le rende faux,

Ou il ne l'assure pas ou il s'y oppose.

Cette stratégie minimisera le biais de label prématuré et maximisera la sélection équilibrée des classes en rendant le modèle non déterministe, chaque fois qu'il choisit de donner une réponse. La comparaison systématique est supposée promouvoir une discrimination plus consciente au sein des trois catégories de NLI.

## 3.4. Auto-translation d'étiquettes natives (NL-STP)

Native-Label Self-Translation Prompting introduit une contrainte de raisonnement en deux étapes. Le modèle est invité à :

Raisonner entièrement dans la langue cible,

Prendre le meilleur terme de décision dans cette langue,

Seul le mot de décision sélectionné doit être traduit en anglais,

Produire exactement une étiquette en anglais.

Cette méthode vise à minimiser le décalage sémantique interlinguistique entre l'espace de raisonnement et l'espace d'étiquetage. En encourageant le raisonnement interne dans la langue cible avant le mappage aux étiquettes anglaises, NL-STP teste si le découplage linguistique améliore la fiabilité de l'inférence dans des contextes multilingues.

## 3.5. Invites sensibles aux scripts

L'invite sensible au script oriente le processus de raisonnement directement vers l'élément de script linguistique de l'entrée. On dit au modèle de prendre le texte littéralement, puis de raisonner et de faire un choix sur l'étiquette prise dans la langue cible. Bien que nos expériences soient basées sur des données en script latin comme source principale, une telle stratégie est utilisée pour étudier si le renforcement explicite du script et du contexte de la langue a un effet sur la stabilité de l'inférence.

Collectivement, ces stratégies nous permettent d'analyser comment l'ancrage linguistique, le cadrage culturel, la structuration contrastive des décisions et le mappage interlingue des étiquettes influencent le comportement NLI multilingue dans les langues africaines à faibles ressources.

## 4. Configuration expérimentale

## 4.1. Jeu de données

Nous évaluons nos stratégies d'incitation sur le benchmark AfriXNLI, un ensemble de données multilingues d'inférence en langage naturel (NLI) couvrant plusieurs langues africaines. Nous ciblons trois langues : le swahili, le yoruba et le haoussa. Dans toutes les langues, l'ensemble de test complet de 600 exemples (équilibré de manière égale par les trois étiquettes : implication, contradiction et neutre, 200 instances chacune) est utilisé. Le sous-échantillonnage n'est pas pratiqué car la taille de l'ensemble de test est modérée et équilibrée. Tous les résultats rapportés sont calculés sur la répartition complète du test pour chaque langue.

## 4.2. Modèles

Nous évaluons deux grands modèles de langage de taille moyenne à poids ouverts :

Llama3.2-3B

Gemma3-4B

Nous ne sommes pas intéressés par la réalisation de performances de pointe, mais plutôt par l'examen du comportement d'incitation dans des environnements limités par des ressources. Les modèles choisis sont des cas de déploiement réalistes basés sur des paramètres à faibles ressources où des modèles à grande échelle pourraient ne pas être disponibles.

Toutes les expériences sont réalisées dans un cadre de zéro-shot, sauf indication contraire. Aucun réglage fin, entraînement d'adaptateurs ou mise à jour de paramètres n'est effectué.

## 4.3 Protocole d'incitation

Dans la section 3, chacune des stratégies de prompting est évaluée individuellement dans chaque combinaison de langue et de modèle. Il est demandé aux modèles de ne fournir qu'une seule étiquette en anglais : entailment, contradiction ou neutral, comme expliqué. Les paramètres de génération sont maintenus déterministes (température = 0) pour assurer la reproductibilité et réduire la variabilité stochastique dans les sorties d'étiquettes. Aucune démonstration few-shot ni raisonnement par chaîne de pensée n'est appliqué dans l'évaluation principale.

Pour l'analyse comparative, nous évaluons en outre une ligne de base augmentée avec des exemples à quelques coups et une incitation à la chaîne de pensée pour évaluer si les incitations structurées à zéro coup peuvent surpasser les lignes de base renforcées par un raisonnement plus fort.

## 4.4. Métriques d'évaluation

Nous rapportons:

Exactitude

Macro-F1

Scores F1 par classe (Implication, Contradiction, Neutre)

Étant donné qu'il y avait une distribution équilibrée des classes, Macro-F1 est un indicateur des catégories. La classe F1 de la forme qui est particulièrement significative dans notre étude a un biais de prédiction élevé et un effondrement de classe neutre dans un certain nombre de stratégies d'incitation. Nous mettons donc l'accent sur l'analyse par classe plutôt que sur l'exactitude agrégée.

## 4.5. Conception de l'analyse

Notre analyse se concentre sur trois dimensions :

Distribution des prédictions et changements de comportement par classe.

Cohérence interlinguistique des stratégies d’incitation

Comparaison entre le zero-shot prompting structuré et les baselines plus robustes few-shot + CoT

Nous étudions l'influence de la formulation des prompts en soi sur le comportement d'inférence multilingue des langues africaines peu dotées, avec une taille de modèle et un jeu de données contrôlés, afin de comprendre le rôle de la formulation des prompts seule dans le comportement d'inférence multilingue.

## 5. Résultats

Nous évaluons cinq stratégies d'incitation dans trois langues (swahili, yoruba, haoussa) et deux modèles de poids ouvert de taille moyenne (Llama3.2-3B et Gemma3-4B). Les métriques sont rapportées sur un test complet de 600 exemples de chaque langue. Les résultats globaux sont résumés dans le Tableau 1 de l'Annexe, qui rapporte les valeurs d'exactitude et de score macro-F1 pour toutes les combinaisons de modèles de langage. Des distributions détaillées du comportement et des prédictions par classe sont également disponibles dans le tableau 2 de l'annexe.

## 6. Analyse

## 6.1. Performance globale

Dans toutes les langues et tous les modèles, il existe des variations significatives des performances en fonction de la formulation des invites. La référence d'incitation zero-shot présente un niveau d'exactitude modéré, mais contient de fortes tendances au déséquilibre de classes dans certains environnements. Les stratégies systématiques d'incitation modifient à la fois la performance globale et la performance des classes. La figure 1 indique que l'ampleur et la direction des gains sont beaucoup plus importantes selon les stratégies, bien que l'incitation contrastive présente le rendement le plus stable, comme le montre le tableau 1. La figure 2 démontre une tendance correspondante de manière similaire à Gemma3-4B et le fait que le cadrage décisionnel contrastif est une généralisation inter-architecturale. Parmi les méthodes considérées, pour Llama3.2-3B, l'incitation contrastive élève l'exactitude sur le swahili de 34,5 % (référence) à 37,2, et le macro-F1 de 0,29 à 0,36 (voir tableau 1 de l'annexe). Pour Gemma3-4B, l'incitation contrastive génère la plus haute exactitude en swahili 42,2 % et la deuxième plus haute exactitude en yoruba 38,3 %. Dans la plupart des environnements, le prompting contrastif atteint des performances compétitives, mais parfois même le prompt de base performe mieux que lui.

p04-01.png

Figure 1 : Amélioration de l'exactitude delta par rapport à la référence zero-shot pour Llama3.2-3B selon les stratégies d'incitation et les langues. Les valeurs positives indiquent des gains par rapport à la référence ; les valeurs négatives indiquent une dégradation. Les améliorations les plus constantes sont celles apportées par l'incitation contrastive (à travers les langues).

p04-02.png

Figure 2 : Tableau de l'amélioration de l'exactitude delta de Gemma3-4B entre la base zero-shot et les stratégies d'incitation dans les deux langues. L'incitation contrastive montre des gains inter-langues stables par rapport aux autres invites structurées.

L'incitation spécifique à la langue et l'incitation sensible au système d'écriture présentent des résultats contradictoires. Bien qu'ils servent parfois à améliorer les performances sur des paires de modèles de langage spécifiques, ils entraînent également un biais de prédiction plus élevé sur d'autres modèles. Le Native-Label Self-Translation Prompting (NL-STP) a montré de meilleurs résultats dans certains paramètres, néanmoins, il montre une instabilité et peu de fiabilité.

## 6.2. Comportement de classe

Comparaison par classe F1 (voir le tableau 2 de l'annexe) indique que les modèles sont biaisés vers la prédiction d'une classe spécifique comme la classe neutre ici. Le modèle évite de prédire entièrement la contradiction dans certains cas, c'est pourquoi le score F1 de l'étiquette Contradiction s'effondre à 0 dans certains cas. Dans certaines langues, même l'invite zero-shot au niveau de référence présente déjà certaines caractéristiques déséquilibrées. Les invites utilisées systématiquement peuvent aggraver ou atténuer ce comportement. De nombreux cas montrant des comptes énormes dans la prédiction de la classe Neutre mais très peu pour l'étiquette Contradiction et des motifs comme 145/0/455, 51/0/549, etc. pour Neutre/Contradiction/Implication sont observés (Voir Tableau 2 de l'Annexe).

L'incitation spécifique à la langue montre une F1 plus équilibrée entre les classes, tandis que des performances plus stables entre les classes ont été observées dans les cas où l'incitation contrastive était utilisée. L'incitation zero-shot, en revanche, a montré des résultats globaux décents mais des prédictions fortement asymétriques. La conception de l'invite ici améliore non seulement l'exactitude, mais elle modifie également le comportement de la classe ici.

## 6.3. Tendances interlangues et intermodèles

Les schémas de performance varient selon les langues. Les gains réalisés dans la langue swahili ne s'étendent pas nécessairement aux langues yoruba et haoussa, ce qui signifie que l'efficacité de l'incitation dépend des caractéristiques linguistiques. Lors d'une comparaison modèle à modèle, Gemma3-4B est considéré comme ayant un comportement par classe légèrement plus stable que Llama3.2-3B, mais tous deux sont sensibles à la structure de l'invite. Il est également important de noter que l'incitation contrastive donne des gains plutôt fixes dans les deux architectures indiquant une absence de forte dépendance du modèle.

## 6.4 Meilleure stratégie par rapport à la ligne de base (Zero-Shot)

Le comportement des classes dans les stratégies est représenté graphiquement à la Figure 3 dans Gemma3-4B. Le même résultat est illustré dans la Figure 4, qui montre encore plus d'instabilité sur le cas de Llama3.2-3B. Dans toute langue et tout modèle, l'incitation contrastive semble être la stratégie la plus stable et la plus progressivement améliorée par rapport à la base. Malgré une variation spécifique à la langue dans l'ampleur de l'exactitude absolue gagnée, l'incitation contrastive diminue l'asymétrie extrême des prédictions dans la plupart des configurations, et augmente le macro-F1. Le comportement de déséquilibre est commun à l'incitation de référence : elle tend à surestimer l'étiquette neutre ou s'effondre simplement en une étiquette dominante. Inversement, la comparaison structurée proposée par l’incitation contrastive facilite une évaluation plus égale entre l’implication, la contradiction et la neutralité. Il en résulte une meilleure stabilité du F1 par classe, où les gains en exactitude globale peuvent sembler faibles.

p05-01.png

Figure 3 : Carte thermique F1 par classe de Gemma3-4B, entre les stratégies de prompting, les langues et les étiquettes (E, C, N). Plus les valeurs sont foncées, meilleure est la performance sur la base des classes. Sous une variété de configurations de prompting, une instabilité de la classe neutre est apparente.

p05-02.png

Figure 4 : Carte thermique F1 par classe pour Llama3.2-3B selon les stratégies de prompt, les langues et les étiquettes. Comparé à Gemma3-4B, Llama présente une sensibilité plus marquée à la formulation des prompts et un déséquilibre de classe plus important dans certaines configurations.

Par ailleurs, il est important de noter que toutes les langues ne s'améliorent pas de manière égale. Certaines configurations de modèle présentent des gains plus importants en swahili et en haoussa qu'en yoruba, ce qui indique que l'interaction entre l'efficacité du modèle de prompt et la structure linguistique et les représentations du modèle est évidente. L'incitation contrastive n'apporte cependant pas de régressions drastiques dans tous les cas ce qui soutient sa forte présence.

## 6.5 Effondrement de la classe neutre et biais de prédiction

L'effondrement de la classe neutre, dans lequel la vérité terrain est équilibrée mais où les modèles prédisent tous mal les cas neutres, est un thème récurrent commun à de nombreuses stratégies d'incitation. Le prompting spécifique à la langue avec Llama3.2-3B Yoruba et Hausa a montré un F1 neutre égal à 0,00 bien que la vérité terrain soit équilibrée (200 instances de neutre). Inversement, l'incitation contrastive élève la F1 neutre à 0,42 (Swahili), 0,15 (Yoruba) et 0,33 (Hausa). Dans le cas de Gemma3-4B, le F1 neutre de base de Yoruba est de 0,45, mais la valeur s'effondre à 0,00 lorsqu'elle est soumise à un prompting spécifique à la langue, mais rebondit à 0,41 après un prompting contrastif. Cette tendance est particulièrement visible dans le modèle de base et certaines configurations spécifiques aux langues, dans lesquelles le F1 par classe des approches neutres atteint zéro. Cela est bien illustré dans la Figure 5.

p06-01.png

Figure 5 : F1 de la classe neutre entre les stratégies d'incitation de Llama3.2-3B. Il existe un certain nombre de stratégies qui provoquent un effondrement de la classe neutre, et l'incitation contrastive présente une performance neutre plus stable.

La figure 6 montre un schéma similaire mais légèrement plus stable pour Gemma3-4B.

La méthode d'incitation spécifique à la langue, bien qu'elle repose sur le raisonnement pragmatique, connaît en réalité des occasions où l'incitation spécifique à la langue améliore les prédictions d'implication au détriment de la stabilité de la classe neutre. Le NL-STP dans certains cas augmentera l'alignement implication/contradiction, mais il n'est pas nécessairement capable d'éviter l'effondrement.

L'incitation contrastive atténue ce phénomène en encadrant explicitement la décision comme une comparaison à trois voies. Il semble décourager l'engagement prématuré envers une classe dominante en faisant en sorte que le modèle tienne compte d'abord des interprétations concurrentielles. Cette discrimination structurée conduit à des distributions de prédiction plus équilibrées entre les langues.

p06-02.png

Figure 6 : F1 de la classe neutre selon les stratégies d'incitation de Gemma3-4B. L'occurrence de l'effondrement de la classe neutre est réduite par l'incitation contrastive par rapport aux autres stratégies.

## 6.6 Cohérence interlinguistique

L’efficacité instantanée est différente en swahili, en yoruba et en haoussa. Certaines des stratégies utilisées fonctionnent mieux dans une langue particulière, mais montrent des résultats insignifiants ou instables sur les autres. Cela implique qu'on ne peut pas supposer que le multilingue prompting peut être uniformément transféré entre des langues apparentées.

Néanmoins, là où il y avait ces différences, l'incitation contrastive montre l'uniformité dans toutes les trois langues. Les cas de stabilité dans sa performance suggèrent que le cadrage de décision structuré peut avoir une meilleure généralisation que les restrictions de raisonnement fondées sur la culture ou traduites en interne.

## 6.7. Observations au niveau du modèle

En comparant les architectures, Gemma3-4B présente un comportement légèrement plus stable par classe que Llama3.2-3B, en particulier sous l'incitation structurée. Néanmoins, les deux modèles ne sont pas insensibles à la formulation de l'actualité. La stabilité relative de l’incitation contrastive dans les deux modèles suggère que son efficacité réside dans la structuration de la prise de décision mais pas dans les particularités du modèle.

## 7. Discussion

Les résultats de notre étude indiquent que le niveau de NLI multilingue dans les langues africaines en situation de faibles ressources est extrêmement délicat quant à la formulation de l'incitation. Même lorsque les différences générales d'exactitude sont intermédiaires, on observe une restructuration significative des distributions de comportement et de prédiction des classes selon la structure des prompts. Cela implique que l'évaluation de l'environnement multilingue doit être effectuée pour regarder au-delà de l'exactitude globale et examiner de plus près l'étalonnage et la stabilité de l'étiquetage.

L'une des principales conclusions de notre travail est que, à la suite d'un certain nombre d'arrangements d'incitation, la tendance à l'apparition d'un effondrement de la classe neutre est prédominante. Même avec des distributions égales des classes dans AfriXNLI, les modèles ne prédisent pas souvent le neutre, et cela repose sur des sollicitations minimales ou formulées de manière pragmatique. Cette observation montre qu'en cas d'instructions de tâche sous-spécifiées, il existe une tendance à des étiquettes imprévisibles qui basculent par défaut vers des interprétations plus décisives (implication ou contradiction). Un tel biais est encore plus fort dans les langues peu dotées, où les données de pré-entraînement du modèle et le texte cible peuvent déjà contenir une inadéquation sémantique.

Le prompting contrastif atténue systématiquement cette instabilité. En présentant explicitement des interprétations concurrentes avant d'exiger une décision, il introduit une contrainte structurelle légère qui encourage un raisonnement plus équilibré. Cela suggère que le cadrage de la décision et non des démonstrations supplémentaires ou des chaînes de raisonnement plus longues peuvent jouer un rôle essentiel dans l’amélioration de la robustesse de l’inférence. Dans les environnements à ressources limitées, où la curation few-shot et l'incitation par chaîne de pensée peuvent être impraticables ou coûteuses en calcul, l'incitation zero-shot structurée offre une alternative convaincante.

Dans un sens plus large, nos résultats répondront aux questions de recherche posées dans la Section 1 :

RQ1 : La conception de l'incitation a un fort impact sur le comportement d'inférence dans les classes, en réformant régulièrement les distributions de prédiction même dans les cas où la différence d'exactitude serait modérée.

RQ2 : L'incitation contrastive atténue le biais de prédiction et réduit l'effondrement de la classe neutre, démontrant une meilleure calibration entre les étiquettes.

RQ3 : Les incitations soigneusement conçues peuvent rivaliser ou être meilleures avec quelques exemples de CoT dans des contextes multilingues à ressources limitées de NLI.

En général, la discussion montre que la performance de la NLI multilingue dans les langues à faibles ressources de l’Afrique est très sensible liée à la création en temps opportun. L'incitation basée sur la comparaison effectuée de manière structurée fournit le comportement le plus stable et le plus robuste, ce qui implique que le cadrage des décisions est un facteur important dans la fiabilité de l'inférence multilingue.

Ces résultats soulignent que l'ingénierie en temps opportun dans un environnement multilingue ne doit pas seulement viser à atteindre une exactitude supérieure, mais aussi s'efforcer de permettre une action d'inférence égale, stable et fondée sur des critères linguistiques.

## 8. Conclusion

Dans le banc d'essai AfriXNLI et avec deux modèles à poids ouverts de taille moyenne, nous avons réalisé une étude systématique des méthodes d'incitation zero-shot pour l'inférence en langage naturel en swahili, en yoruba et en haoussa. Nos résultats montrent que la conception des prompts influence significativement le comportement par classe et la stabilité des prédictions, même lorsque les différences d'exactitude globale sont modestes.

Nous observons un effondrement fréquent de la classe neutre et un biais de prédiction sous plusieurs formulations d'incitation, soulignant l'importance d'analyser la performance par classe plutôt que de s'appuyer uniquement sur des mesures agrégées. Parmi les stratégies évaluées, l’incitation contrastive apparaît comme la plus stable et systématiquement la plus stable parmi les langues et les modèles.

Il est important de noter que des incitations zero-shot soigneusement structurées peuvent égaler ou surpasser des références plus fortes enrichies d'exemples few-shot et de raisonnement par chaîne de pensée. En général, nos résultats indiquent que dans les langues africaines à faibles ressources, des éléments tels que la formulation des décisions et la conception d'invites ajustées à la langue sont d'une importance cruciale pour la fiabilité de la NLI multilingue. Les travaux futurs devraient présenter des ensembles d'évaluation plus soignés ; de plus en plus de langues africaines font constamment l'objet d'efforts en matière d'expansion de leurs jeux de données vers des jeux de données de style NLI, ainsi que d'exploration des interactions entre l'invite structurée et les méthodes d'adaptation légères.

## 9. Considérations éthiques et limites

Faible couverture des langues : Nous n'évaluons que trois langues africaines (swahili, yoruba, haoussa). La découverte pourrait ne pas être généralisable à d'autres langues sous-dotées en ressources.

Benchmark unique : Les expériences sont réalisées uniquement sur AfriXNLI. Il serait amélioré en testant d'autres données NLI.

Contraintes d'échelle du modèle : Nous utilisons des modèles ouverts de taille moyenne (3–4B). Les modèles de fondation plus grands ou multilingues peuvent présenter des sensibilités d'incitation différentes.

Pas d’analyse d’erreur qualitative : nous mettons l’accent sur les mesures quantitatives. Une analyse plus détaillée des erreurs au niveau des instances pourrait être utilisée comme moyen de mieux comprendre le phénomène de l'effondrement de la classe neutre et du désalignement sémantique.

## 10. Références bibliographiques

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, and Others. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers). Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, and Others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers). Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Ibrahim Said Ahmad, and Others. 2025. AfroXLMR-social: Adapting pre-trained language models for African languages social media text. In Findings of the Association for Computational Linguistics: EMNLP 2025. Association for Computational Linguistics.

Happy Buzaaba, Alexander Wettig, and David Ifeoluwa Adelani. 2025. Lugha-llama: Adapting large language models for african languages.

Masakhane NLP Community. 2024. Afrixnli: Dataset.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, and Others. 2023. Afriteva: Multilingual sequence-to-sequence models for african languages. In Proceedings of the 2023 Conference on EMNLP.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, and Others. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on EMNLP. Association for Computational Linguistics.

Xuan-Phi Nguyen, Mahani Aljunied, Shafiq Joty, and Others. 2024. Democratizing LLMs for low-resource languages by leveraging their English dominant abilities with linguistically-diverse prompts. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers). Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, and Others. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025. Association for Computational Linguistics.

Atnafu Lambebo Tonja, Bonaventure F. P. Dossou, Jessica Ojo, and Othes. 2024. Inkubalm: A small language model for low-resource african languages.

Christopher Toukmaji. 2024. Few-shot cross-lingual transfer for prompting large language models in low-resource languages.

## A. Annexe - Modèles de prompts

Cette section présente les modèles de requêtes exacts utilisés pour chaque stratégie dans nos expériences où {lang}, {premise} et {hypothesis} sont remplacés à l'exécution.

## A.1. Incitation spécifique à la langue

PROMPT = """

You are interpreting these sentences as a native {lang} speaker, using everyday {lang} understanding and cultural context.

INSTRUCTIONS:

1) Reason as a native {lang} speaker would in daily conversation, not using formal logic.

2) Consider what a typical speaker would naturally infer from the first sentence about the second.

3) Decide the relationship based on common-sense and pragmatic understanding in {lang}.

4) Output exactly ONE English word: entailment, contradiction, or neutral.

5) Do NOT output explanations or any extra text.

Decision rules (according to native {lang} usage):

entailment: a typical {lang} speaker would accept the second sentence as true because of the first.

contradiction: a typical {lang} speaker would judge the second sentence as incompatible with the first.

neutral: a typical {lang} speaker would find that the first does not clearly determine the second.

Premise: "{premise}" Hypothesis: "{hypothesis}" Answer:

"""

## A.2. Incitation contrastive

PROMPT = """

You are comparing three possible interpretations of the relationship between the following sentences.

INSTRUCTIONS:

1) Consider each of the three possibilities below.

2) Decide which one best matches the relationship between the sentences.

3) Output exactly ONE English word: entailment, contradiction, or neutral.

4) Do NOT output explanations or any extra text.

Interpretations:

- entailment: the premise makes the hypothesis true.

- contradiction: the premise makes the hypothesis false.

- neutral: the premise neither guarantees nor contradicts the hypothesis.

Premise: "{premise}" Hypothesis: "{hypothesis}" Which interpretation fits best? Answer:

"""

## A.3. Prompting par auto-traduction avec étiquettes natives (NL-STP)

PROMPT = """

You must decide the relationship using the target language first, and only then map it to English.

INSTRUCTIONS:

Step 1: Read the sentences and reason entirely in {lang}.

Step 2: Choose the most appropriate decision word in {lang}.

Step 3: Translate ONLY that chosen decision word into English.

Step 4: Output exactly ONE English word: entailment, contradiction, or neutral.

Do NOT output explanations or any other text.

Premise: "{premise}" Hypothesis: "{hypothesis}" Final Answer (English, one word only):

"""

## A.4. Référence (Zero-Shot)

PROMPT = """

Given the premise and hypothesis, determine their relationship.

Choose exactly one of the following:

- entailment

- contradiction

- neutral

Premise: "{premise}" Hypothesis: "{hypothesis}" Answer:

"""

## A.5. Prompting sensible au système d'écriture

## Variante Ajami :

PROMPT = """

The following text is written in the Arabic-derived Ajami script used for {lang}.

INSTRUCTIONS:

1) Internally transliterate the text into {lang} written in Latin script. Do NOT output it.

2) Reason in {lang}.

3) Decide the relationship.

4) Output exactly ONE English word: entailment, contradiction, or neutral.

Decision rules:

- entailment: premise makes hypothesis true.

- contradiction: premise makes hypothesis false.

- neutral: neither true nor false.

Premise (Ajami): "{premise}" Hypothesis (Ajami): "{hypothesis}" Answer:

"""

## Variante en système d'écriture latin :

PROMPT = """

You are a fluent {lang} speaker.

INSTRUCTIONS:

1) Read and reason in {lang}.

2) Decide the relationship.

3) Output exactly ONE English word: entailment, contradiction, or neutral.

Decision rules:

- entailment: premise makes hypothesis true.

- contradiction: premise makes hypothesis false.

- neutral: neither true nor false.

Premise: "{premise}" Hypothesis: "{hypothesis}" Answer:

"""

## B. Annexe - Résultats complets

p11-01.png

Tableau 1 : Exactitude et Macro-F1 selon les stratégies d'incitation, les langues et les modèles.

p12-01.png

Tableau 2 : Scores F1 par classe et distributions de prédiction.
