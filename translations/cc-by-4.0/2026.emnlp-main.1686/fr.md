> Machine translation (fr) of "TranslatePsy-AfriSLM: High-Quality Data Scaling For Low-Resource Machine Translation" by Milan Gritta, Patrik Lambert, Jihye Back, Amril Nazir, https://aclanthology.org/2026.emnlp-main.1686/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TranslatePsy-AfriSLM : mise à l'échelle de données de haute qualité pour la traduction automatique de langues peu dotées

Milan Gritta, Patrik Lambert, Jihye Back, Amril Nazir

**Affiliations**  
Milan Gritta∗ and Patrik Lambert∗ and Jihye Back∗ and Amril Nazir  
Tether AI Research  


## Résumé

Les progrès rapides en Intelligence Artificielle ont largement ignoré les langues africaines, créant un fossé numérique qui limite l'adoption de l'IA sur le continent. Les LLM open source récents sont systématiquement sous-performants sur la traduction automatique des langues africaines, tandis que le manque de données parallèles open source à grande échelle et de haute qualité a limité le développement de petits modèles de langage (SLM) compétitifs. Nous introduisons TranslatePsy-AfriSLM, une collection de ressources de traduction automatique open source pour 19 langues subsahariennes africaines, incluant des données parallèles curatées, des données synthétiques spécialisées africaines, et une famille de SLMs affinés. Notre étude empirique montre que le filtrage de l'estimation de la qualité unifiée élimine jusqu'à 96% des tokens d'entraînement sans dégrader la qualité, et que les données synthétiques filtrées dominent le front de Pareto qualité-efficacité. Ajustés sur le mélange de données résultant, les TranslatePsy-AfriSLMs surpassent des systèmes considérablement plus grands, y compris TranslateGemma-27B et Qwen3.5-122B-A10B, avec aussi peu que 0,8B de paramètres.

## 1 Introduction

Le sous-investissement en IA sur le continent africain (Nwagbala et al., 2025; Diallo et al., 2025; Isangula, 2025) a créé une barrière d'adoption significative pour plus d'un milliard de personnes, les empêchant de tirer pleinement parti des avantages de productivité et de collaboration que l'IA peut offrir (Maluleke, 2025). Un excellent exemple en est le manque de SLM performants pour la traduction automatique (TA), un utilitaire essentiel pour faciliter la communication, le commerce et l'éducation transfrontaliers (Ssemugabi, 2025; Moukatib et Seddik, 2026). Cependant, la plupart des LLM open-source de pointe tels que Apertus (Hernández-Cano et al., 2025), Qwen3 (Yang et al., 2025), TranslateGemma (Finkelstein et al., 2026), Hunyuan-MT (Zheng et al., 2025) ou Qwen3.5 (Team, 2026) sont systématiquement sous-performants sur la TA des langues africaines, voir Figure 1, tout en encourant des coûts de fonctionnement substantiels en raison d’un grand nombre de paramètres.

p01-01.png

Figure 1 : TranslatePsy-AfriSLMs surpassent les LLMs de pointe tels que TranslateGemma-27B. Le graphique montre les scores SSA-COMET sur le banc d'essai BOUQuET.

De plus, adapter efficacement les SLM existants pour soutenir cette tâche reste un défi en raison de la rareté de données de haute qualité, open source et en quantités suffisantes, comme le montre notre enquête dans Contexte (§2). Les grands dépôts Internet sont extrêmement non structurés et bruyants, le signal d'entraînement est parcimonieux et le budget de tokens dramatiquement gonflé. Les ensembles de données existants et les traductions de qualité humaine sont trop petits, n’offrant que des améliorations modestes. Par conséquent, pour soutenir une adaptation efficace des modèles pour la TA à faibles ressources, nous introduisons TranslatePsy-AfriSLM, une ressource de TA en langue africaine open-source comprenant des données parallèles de haute qualité pour 19 langues d’Afrique subsaharienne et une famille de SLM hautement performants (Tableau 3 et Figure 1). Notre approche est systématiquement validée sur des bancs d'essai clés, avec des analyses et des insights approfondis qui peuvent guider les recherches futures. Les modèles TranslatePsy-AfriSLM dépassent les capacités de traduction des langues africaines des LLM de pointe tels que TranslateGemma-27B et Qwen3.5-27B (et 122B-A10B) avec seulement 0,8B de paramètres. Notre plus petit modèle surpasse même les modèles d'encodeur-décodeur NLLB dédiés tout en préservant les capacités conversationnelles (Figure 15).

p02-01.png

Figure 2: Pipeline de données TranslatePsy-AfriSLM. Les sources parallèles et monolingues sont unifiées par prétraitement, filtrage QE, calibrées sur le Human Mix. Enfin, les mixes Open-Source et Synthetic optimaux sont sélectionnés.

## 2 Contexte

## 2.1 Ressources d'entraînement pour la traduction automatique des langues africaines

Les jeux de données existants sur la TA en Afrique révèlent un compromis persistant entre l'échelle, la couverture et la qualité de traduction. Nous les regroupons grosso modo en 3 catégories : les grands référentiels non structurés, les corpus organisés de taille moyenne et les petits ensembles de données de qualité humaine.

Grand mais non structuré. Les dépôts de données tels que OPUS (Tiedemann, 2012), MALA (Ji et al., 2024), WMT22 (Adelani et al., 2022b) et Fine Translations (Penedo et al., 2026) contiennent de grandes quantités de données parallèles. Cependant, ils varient considérablement en termes de volume, de couverture linguistique et de direction de traduction, tout en souffrant de taux de duplication élevés, de contamination des ensembles de tests et de texte bruyant. NLLB (Team et al., 2022) a exploité environ 18 milliards de paires de phrases à travers 200 langues, mais n'a pas publié un corpus fixe et de haute qualité adapté à l'adaptation efficace des modèles de TA pour les langues africaines.

De taille moyenne et organisé. AfriNLLB est actuellement le seul jeu de données facilement accessible, de taille moyenne et organisé pour la TA (Moslem et al., 2026). Cependant, il ne couvre que 9 langues africaines, et environ 50 % de ses ∼3 millions de paires incluent l'arabe ou des langues européennes. AfriqueLLM (Yu et al., 2026) adapte les LLM de pointe pour les langues africaines grâce à un pré-entraînement continu. Bien que sa portée générale améliore considérablement la TA, ses données d'entraînement n'ont pas été rendues publiques (une lacune que nous visons à combler). Nous rapportons des comparaisons avec les modèles AfriqueLLM dans la Figure 1 et les SLM entraînés sur les données AfriNLLB dans la Section 5.4.

Petit mais de qualité humaine. Plusieurs ensembles de données sont disponibles dans ce sous-ensemble, par exemple MMT-Africa (Emezue et Dossou, 2021), AfriDOC-MT (Alabi et al., 2025), SMOL (Caswell et al., 2025), LAFAND-MT (Adelani et al., 2022a), WMT24pp (Deutsch et al., 2025), MENYO-MT (Adelani et al., 2021). Cependant, ils se produisent en quantités limitées et ont une couverture linguistique inégale. Nous montrons que malgré leurs traductions de haute qualité, de tels mélanges ne donnent que des améliorations modestes (§5.3), plus petites que celles d'AfriNLLB et substantiellement plus petites que nos meilleurs mélanges TranslatePsy-AfriSLM. Cela motive davantage notre curation de données à grande échelle et axée sur la qualité.

## 2.2 Estimation de la qualité pour le filtrage des données

Afri-COMET (Wang et al., 2024) et plus récemment SSA-COMET (Li et al., 2025) ont été introduits comme des alternatives centrées sur l'Afrique, sans référence, à COMET (Rei et al., 2020), COMET-KIWI (Rei et al., 2022b) et MetricX (Juraska et al., 2023). Des travaux antérieurs les ont utilisés pour filtrer des textes parallèles en langues africaines (Yu et al., 2026; Uemura et al., 2026; Moslem et al., 2026). Cependant, deux questions restent sans réponse : (1) l'utilité comparative de chaque métrique comme filtre de données d'entraînement, par opposition à une métrique d'évaluation, validée sur une traduction automatique (TA) à grande échelle de langues africaines ; et (2) si une combinaison de métriques individuelles fonctionnerait de manière plus cohérente, et si oui, comment combiner efficacement plusieurs métriques de qualité (QE) (§3).

## 3 TranslatePsy-AfriSLM

Nous abordons l'hétérogénéité des données de TA en langues africaines avec un pipeline de curation en plusieurs étapes (Figure 2) appliqué aux paires de phrases open source et synthétiques (§3.1). Après un prétraitement structurel standard, nous évaluons les paires brutes à l'aide de l'estimation de la qualité unifiée (3.2), un score z robuste qui agrège plusieurs métriques de QE. Nous étudions ensuite les méthodes de sélection de la quantité de données pour le post-entraînement (§3.3).

## 3.1 Sources de données

Données parallèles. Nous sourçons des données à partir de quatre grands dépôts open source : WMT22 (Adelani et al., 2022b), MALA (Ji et al., 2024), OPUS (Tiedemann, 2012) et Fine Translations (Penedo et al., 2026). Contrairement aux données synthétiques, où nous pouvons contrôler le volume et la direction de la génération, les corpus open source ont des distributions fixes et souvent très inégales entre les langues et les directions de traduction. Par conséquent, ces variables peuvent varier considérablement entre les sources. Par conséquent, nous limitons chaque paire de langues à un maximum de 5 millions de paires de phrases pour atténuer les effets «gagnant-prend-tout». Ce processus nous donne environ 427 millions de paires de phrases brutes, voir le Tableau 5 pour un détail par langue.

Données monolingues. Nous avons utilisé le corpus MADLAD-400 (Kudugunta et al., 2023) pour obtenir des données synthétiques, voir « Génération synthétique » ci-dessous. Pour chacune des 19 langues africaines considérées dans ce travail, nous avons traité toutes les données disponibles. Pour l'anglais, en raison du grand volume de données disponibles, nous avons échantillonné au hasard 3,6 millions de documents. Nous présentons des statistiques détaillées, par langue, dans le Tableau 6.

Prétraitement. Cela inclut le nettoyage standard, les vérifications linguistiques, la déduplication et la décontamination des ensembles de tests. Les détails sont fournis dans l'annexe A.1.

Génération de données synthétiques Pour générer des données synthétiques, nous avons traduit les données monolingues avec le modèle encodeur-décodeur NLLB-3.3B, sélectionné comme modèle enseignant sur la base de nos bancs d'essai dans le Tableau 24. Voir l'Appendice A.1 pour les paramètres de génération.

## 3.2 Estimation de qualité unifiée

Nous visons à filtrer les données open-source et synthétiques avec les métriques AfriCOMET, SSA-COMET et MetricX QE. Comme nous le montrons plus tard (§5.1), aucun estimateur de qualité ne se comporte systématiquement le mieux pour toutes les métriques d'évaluation. Cela motive l'agrégation des trois estimateurs en un seul score pour un filtrage plus cohérent. Cependant, une agrégation naïve semble impraticable, car les scores ont des polarités distinctes (plus haut versus plus bas est mieux) et leurs gammes varient selon les modèles QE, les directions linguistiques et les corpus d'entraînement. Pour y remédier, nous unifions les estimations de qualité d’AfriCOMET, SSA-COMET et MetricX en les mappant dans un z-score robuste partagé (Eq. 2), calibré sur l’ensemble de données suivant.

Human Mix. Nous avons compilé ~352 k paires de haute qualité traduites par l'humain à partir de deux jeux de données (voir l'annexe A.2 pour plus de détails) à deux fins distinctes : a) pour fournir une référence de qualité humaine pour les paramètres robustes du score z, et b) pour montrer que des données traduites par des humains de haute qualité mais à échelle limitée sont insuffisantes pour une adaptation efficace en post-entraînement.

Score z robuste moyen. Pour chaque direction de traduction d et pour chaque métrique m, nous calculons les statistiques de calibration Human Mix : la médiane x̃<sub>d,m</sub> et l'Écart Absolu Médian (MAD) :

p03-01.png

Chaque score QE candidat x<sub>i,d,m</sub> est ensuite normalisé par rapport à ces statistiques :

p03-02.png

où s<sub>m</sub> ∈ {+1, −1} inverse les métriques de type "plus bas est mieux" telles que MetricX, de sorte que des valeurs plus élevées indiquent toujours une meilleure qualité. En étalonnant chaque score par rapport aux mêmes statistiques Human Mix (Équation 2), cette normalisation place les sources de données hétérogènes, les directions de traduction et les mesures QE sur une échelle de qualité commune par rapport aux données traduites par des humains. Ils peuvent maintenant être agrégés en calculant la moyenne des scores normalisés per-métriques dans l'équation 3. Nous adoptons ce z-score robuste moyen comme une métrique QE unifiée, désormais désignée simplement par z̄ :

Ce score unifié offre une base plus cohérente pour filtrer des données parallèles hétérogènes.

p03-03.png

Filtrage directionnel. Les scores d'estimation de la qualité ne sont pas symétriques par rapport à l'ordre de leurs arguments ; par conséquent, pour tout couple d'entraînement (X, Y), le score z̄(X, Y) diffère typiquement de z̄(Y, X). Le choix de la direction de notation détermine donc quelles paires de phrases passent le filtre. Nous étudions les stratégies de filtrage suivantes:

Aligné : z̄(X, Y), entraîner X → Y

Inversé : z̄(Y, X), entraîner X → Y

Moyenne : ½(z̄(X, Y) + z̄(Y, X)), entraîner X → Y

La stratégie alignée évalue chaque paire dans la direction d'entraînement, tandis que la stratégie inversée l'évalue dans la direction opposée. La stratégie moyenne fait la moyenne des scores z des deux directions, fournissant potentiellement une alternative équilibrée que nous explorons également.

## 3.3 Sélection de la quantité de données

Une fois la stratégie de QE déterminée, nous devons étudier les méthodes de sélection des quantités de données d'entraînement: 1) Le seuil filtre les paires de phrases inférieures à un score z̄ donné, 2) TopN étend le filtre de seuil en limitant toute paire de langues unique à un maximum d'exemples top-N pour atténuer les grands déséquilibres entre les langues, 3) L'expansion bidirectionnelle est une étape d'augmentation de données orthogonale qui inverse chaque paire de phrases (X, Y) → (Y, X) pour équilibrer les directions de traduction pendant l'entraînement.

## 3.4 Mélanges de données auxiliaires

En plus des mélanges open-source et synthétiques, nous incluons deux mélanges auxiliaires pour maintenir les capacités liées à une traduction automatique plus large.

Instruct Mix est notre jeu de données multilingue avec environ 50% de contenu en langue africaine, totalisant 4,6 millions d'exemples. Nous l'incluons pour préserver les capacités conversationnelles générales et pour étendre la traduction aux paramètres multi-tours. La composition de l'ensemble de données est indiquée au paragraphe A.3.

Asia-Europe Mix couvre 38 langues (environ 24 millions d'exemples). Nous l’incluons pour préserver la qualité de traduction sur les langues à ressources moyennes et élevées et pour étudier si de telles données atténuent l’oubli catastrophique (détails de l’ensemble de données dans §A.4).

## 4 Configuration expérimentale

## 4.1 Réglage fin supervisé (SFT)

Nous post-entraînons les modèles Qwen3.5 (Team, 2026) en utilisant l'ajustement supervisé (SFT), car ils surpassent constamment les autres SLM à usage général dans nos bancs d'essai préliminaires. Chaque modèle subit un ajustement fin (paramètres complets) pendant une époque sur le mélange final d'entraînement sélectionné à partir de nos analyses de données dans la section §5.2, avec une perte calculée uniquement sur les tokens d'assistant. Les détails sont fournis dans l'annexe B.3.

## 4.2 Évaluation

Groupes linguistiques. Nous évaluons la TA sur 19 langues couvertes dans les mélanges de données TranslatePsy-AfriSLM, étiquetées Africa-IID, et un ensemble supplémentaire de 8 langues non vues, étiquetées Africa-OOD, afin d'évaluer la généralisation aux langues hors domaine.

Benchmarks. Nous évaluons sur trois bancs d'essai de traduction : Flores-200 (Team et al., 2022), BOUQuET (Team et al., 2026), et Smol (Caswell et al., 2025). Flores-200 est le benchmark le plus largement utilisé (devtest split, 1 012 phrases), permettant la comparaison avec des travaux antérieurs. BOUQuET est le plus récent benchmark multi-way (test split, 854 phrases) avec une large couverture typologique. Smol (smolsent split, 863 phrases) fournit des données traduites professionnellement dans 89 langues, utilisées exclusivement pour l'évaluation. Chaque benchmark couvre les 19 langues Africa-IID.

Métriques. Nous évaluons la qualité de traduction à l'aide de cinq métriques complémentaires. Nous rapportons trois métriques apprises: COMET-22 (Rei et al., 2022a), une métrique neuronale entraînée sur des évaluations directes humaines, abrégée en C22; SSA-COMET (Li et al., 2025), une variante de COMET basée sur AfroXLM-R développée pour évaluer les langues africaines, abrégée en SSA; et MetricX (Juraska et al., 2024), une métrique de régression basée sur mT5 ajustée sur les cotes DA et MQM, abrégée en MX. Nous rapportons en outre deux métriques basées sur des références qui ne sont pas utilisées pour le filtrage basé sur QE: chrF++ (Popović, 2017), un F-score n-gramme basé sur des caractères et des mots, et spBLEU (Goyal et al., 2021), BLEU calculé sur du texte tokenisé SentencePiece à l'aide du tokenizer Flores-200. COMET-22 et SSA-COMET sont rapportés sur une échelle de 0 à 1 (plus c'est élevé, mieux c'est), chrF++ et spBLEU sur une échelle de 0 à 100 (plus c'est élevé, mieux c'est), et MetricX sur une échelle de 0 à 25 (plus c'est bas, mieux c'est). Étant donné que certaines des mesures apprises utilisées pour l'évaluation se chevauchent avec les estimateurs QE utilisés pour la sélection des données, chrF++ et spBLEU fournissent des signaux complémentaires indépendants du processus de filtrage. Cela nous permet d’évaluer si les améliorations observées se généralisent au-delà des mesures impliquées dans le filtrage basé sur le QE.

p05-01.png

Figure 3 : Comparaison de la qualité des données entre les différentes sources. Chaque colonne montre les percentiles P10, P50 et P90 pour AfriCOMET, SSA-COMET et MetricX, qui sont ensuite normalisés en un score z robuste moyen (ligne du bas).

Références Nous évaluons nos SLMs par rapport à (1) des LLM à usage général : Qwen3 (Yang et al., 2025) et Qwen3.5 (Team, 2026), deux familles puissantes de LLM multilingues à usage général, et Apertus (Hernández-Cano et al., 2025), un modèle massivement multilingue couvrant 1 800+ langues. Parmi ceux-ci, Qwen3.5 obtient les meilleures performances, motivant son utilisation comme backbone et permettant une mesure directe des gains de notre méthodologie. (2) Modèles de traduction dédiés : NLLB (Team et al., 2022), un modèle encodeur-décodeur entraîné sur des données parallèles à grande échelle ; AfriNLLB (Moslem et al., 2026), une variante centrée sur l'Afrique de NLLB ; TranslateGemma (Finkelstein et al., 2026) et Hunyuan-MT (Zheng et al., 2025), des LLM à décodeur seul post-entraînés pour la traduction. (3) Modèles spécialisés dans les langues africaines : AfriqueLLM (Yu et al., 2026), qui adapte Gemma-3, Qwen3 et LLaMA-3.1 via un pré-entraînement continu sur environ 26 milliards de tokens.

## 5 Résultats et analyse

## 5.1 Estimation de la qualité : laquelle est la meilleure ?

Nous étudions d'abord quelle stratégie d'estimation de la qualité est la plus efficace pour le filtrage des données. Toutes les expériences de cette section utilisent des données synthétiques de l'anglais vers les langues africaines, le seul corpus suffisamment grand pour soutenir des comparaisons contrôlées sur les 19 paires de langues, avec plus de 135 millions d'exemples.

Aucun estimateur unique n'est optimal. Nous comparons SSA-COMET, AfriCOMET et MetricX comme estimateurs de qualité individuels pour le filtrage des données. Pour chaque estimateur, nous notons l'ensemble d'entraînement complet, sélectionnons les 2 millions d'exemples les plus pertinents par langue et les utilisons pour le réglage fin de Qwen3.5-2B. Le tableau 1 montre les gains de performance relatifs par rapport à une base de référence choisie au hasard, moyenne entre les ensembles de tests BOUQuET, Flores-200 et Smol. Premièrement, les données filtrées donnent de meilleurs scores de traduction que les données sélectionnées au hasard dans presque tous les cas. Par exemple, même les données sélectionnées à l'aide de MetricX obtiennent un score SSA-COMET plus élevé que la référence. Cependant, l'impact global du filtrage est modéré, suggérant que la qualité initiale du pool d'entraînement synthétique était déjà forte. Deuxièmement, chaque estimateur performe le mieux lorsqu'il est évalué par sa métrique correspondante. Par exemple, l'estimateur SSA-COMET obtient systématiquement le meilleur score SSA-COMET, et il en va de même pour MetricX. De même, l'estimateur AfriCOMET surpasse MetricX QE lorsqu'il est évalué via des variantes COMET. Par conséquent, aucun estimateur unique ne domine toutes les métriques d'évaluation. Cependant, le score z̄ fournit une alternative équilibrée, atteignant au moins le deuxième meilleur score pour chaque mesure. Nous l'adoptons donc comme notre métrique QE pour le reste de l'article.

p05-02.png

Tableau 1 : Qualité de traduction avec des métriques QE individuelles par rapport à des métriques QE unifiées. Les valeurs représentent l'amélioration relative des données filtrées par QE par rapport à une référence sélectionnée aléatoirement pour la traduction de l'anglais vers les langues africaines, en moyenne sur tous les ensembles de test.

Le QE aligné est le meilleur. Nous évaluons si le filtrage QE doit être appliqué: 1) dans le sens de l'entraînement (aligné), 2) à l'opposé du sens de l'entraînement (inversé) ou 3) dans les deux sens (moyen). Ce problème se pose dans les workflows de rétrotraduction, où des paires synthétiques peuvent être générées et filtrées dans une direction, puis inversées pour former des exemples d'apprentissage dans la direction opposée. Dans de tels cas, la direction de notation QE devient inversée par rapport à la direction d'entraînement finale. Pour tester cela, nous comparons des modèles par ailleurs identiques filtrés en utilisant les stratégies alignées, inversées et moyennes définies au §3.2. Les résultats du tableau 2, moyennés sur les directions de traduction et les ensembles de test, montrent que le filtrage inversé dégrade considérablement les performances, en particulier sur MetricX (−12,0 %) et SSA-COMET (−3,1 %), tandis que la stratégie moyenne est plus proche mais reste généralement inférieure à la référence alignée. Cela indique que le filtrage QE doit être aligné avec la direction finale de l'entraînement, même lorsque des données synthétiques sont générées par rétrotraduction. Nous utilisons ainsi le filtrage QE aligné pour le reste de l'article.

p06-01.png

Tableau 2 : Directions d'entraînement versus directions de notation QE. Les pourcentages indiquent les différences moyennes par rapport à la référence alignée.

## 5.2 Comment sélectionner les données ?

Une fois la QE unifiée établie, nous étudions comment la performance de l'entraînement change en fonction de la qualité et de la quantité des données. Nous balayons les seuils de z-score et les combinons avec les trois stratégies introduites au §3.3 à travers des sources de données open-source, synthétiques et combinées. Pour chaque mélange, nous peaufinons Qwen3.5-2B selon la même recette. Nos observations clés :

1. Le filtrage de qualité est très efficace. La figure 4 (en bas à droite) montre le modèle « Open source (Non filtré) » entraîné uniquement sur des paires de phrases brutes, totalisant 44,93 milliards de tokens. Sa qualité relative inférieure peut clairement être vue dans la figure 3. En revanche, une configuration filtrée (en bas à gauche) atteint un score SSA-COMET comparable (0,530 contre 0,528) avec seulement 1,76 milliard de tokens, soit une réduction de 96 %. Cela montre que les données open source brutes contiennent un signal d'entraînement faible qui peut être concentré via une curation dédiée, et que l'augmentation du nombre de tokens utilisables compte plus que la simple augmentation des budgets de tokens. La décomposition de notre meilleure configuration open source est détaillée dans le tableau 5.

2. Les données synthétiques fournissent une meilleure qualité et un volume plus élevé. Parce qu'il est généré à plus grande échelle, en utilisant un modèle enseignant de qualité relativement élevée, ses paires de phrases non filtrées bénéficient déjà de scores de qualité plus élevés que les paires open source brutes (Figure 3). Cela nous permet d'appliquer des seuils de score z̄ beaucoup plus stricts tout en conservant suffisamment de données d'entraînement. Dans les configurations compétitives, les mélanges open source nécessitent généralement des seuils relativement permissifs autour de z̄ ∈ [−0.5, 0.5], tandis que les mélanges synthétiques restent viables sous des seuils considérablement plus stricts, allant de z̄ ≥ 0.68 à z̄ ≥ 1.2. Par conséquent, les mélanges synthétiques dominent les mélanges open source sur presque tous les budgets de jetons d'entraînement.

3. La combinaison de mélanges open-source et synthétiques peut aider à plus petite échelle. Les mélanges combinés peuvent surpasser les mélanges uniquement synthétiques avec des budgets de tokens plus petits, mais cet avantage s'estompe généralement lorsque le budget est augmenté. Par exemple, le meilleur grand mélange combiné utilise plus de tokens et un seuil plus bas que le mélange synthétique final (46.49B tokens, z̄ ≥ 0.41 vs. 32.37B tokens, z̄ ≥ 0.68), mais il a une performance légèrement inférieure. Cela suggère que lorsque suffisamment de données synthétiques de haute qualité sont disponibles, l'ajout de données open source de moindre qualité peut diluer le signal d'entraînement.

4. Le plafonnement TopN est associé à une meilleure efficacité des jetons. L'incorporation de topN avec des configurations basées uniquement sur le seuil, en tant que moyen de limiter l'influence des paires de langues bien dotées, tend à sous-performer en termes absolus, bien qu'elle tende à délivrer une performance relative plus élevée (par token). Cependant, l'effet est faible, par conséquent, les budgets de calcul restreints devraient généralement envisager l'option de plafonnement topN.

5. L'expansion bidirectionnelle comme stratégie robuste. Sur les mixes open-source, synthétiques et combinés, les configurations avec expansion bidirectionnelle s'améliorent toujours par rapport à la configuration équivalente sans expansion. Cela suggère que l'élargissement des exemples sélectionnés aux deux directions de traduction améliore la couverture et maintient les données plus équilibrées. Étant donné que le filtrage est toujours aligné avec la direction d'apprentissage finale, l'expansion bidirectionnelle préserve la fiabilité du QE sans la dégradation causée par le filtrage inversé.

Sur la base de ces observations, nous choisissons la configuration la mieux performante (seuil + expansion bidirectionnelle) comme notre mélange synthétique final TranslatePsy-AfriSLM avec 32,37 milliards de tokens, atteignant un score de 0,632 SSA-COMET.

## 5.3 Quel(s) ensemble(s) de données devrions-nous utiliser?

Dans cette section, nous évaluons plusieurs jeux de données isolément pour étudier leur contribution à la TA.

p07-01.png

Figure 4 : La frontière de Pareto de la performance (SSA-COMET) par rapport aux tokens d'entraînement sur BOUQuET. Chaque forme représente une configuration de modèle ajustée. Les couleurs indiquent la source des données, les formes indiquent la stratégie de filtrage, et le remplissage des formes indique le seuil (plus la forme est remplie, plus le seuil est élevé). Des graphiques détaillés pour chaque métrique et chaque jeu de données sont présentés dans la Figure 14. Les budgets d'entraînement complets et les détails des seuils sont rapportés dans le Tableau 17.

p07-02.png

Figure 5 : Ablation de SFT à source unique sur BOUQuET (Qwen3.5-2B). Chaque modèle est ajusté en utilisant un seul composant de données et évalué avec SSA-COMET. Les pourcentages indiquent les gains relatifs par rapport à la référence.

AfriNLLB était le plus grand ensemble de données open source organisé à ce jour, c’est pourquoi nous l’avons positionné comme notre référence la plus compétitive dans la figure 5. Bien qu'il soit plus bénéfique que le mélange humain, son apport n'a qu'un effet modéré sur la TA des langues africaines.

Human Mix constitue nos données de la plus haute qualité, car elles proviennent de projets mettant fortement l'accent sur des traductions de qualité humaine. La figure 3 montre que Human Mix obtient des scores QE plus élevés que AfriNLLB, ce qui aide à expliquer le fait qu'il atteint des performances comparables malgré sa taille bien plus petite (60,2M contre 535M tokens). Cela suggère que les données de qualité humaine sont très précieuses par token, mais leur échelle limitée les rend insuffisantes pour un post-entraînement efficace de SLM à elles seules.

Instruct-Mix La raison principale de l'inclusion de ce jeu de données dans le mélange final TranslatePsy-AfriSLM est de préserver les compétences conversationnelles de nos SLMs, voir la Figure 15 pour une courte démonstration. Cependant, nous observons qu'il bénéficie de manière inattendue à la traduction automatique, même plus qu'un corpus AfriNLLB dédié (Figure 5). Cela est presque certainement dû aux 2,3M exemples (environ 50% du total) de tâches diverses dans les langues africaines. Cet effet est similaire aux résultats de pré-entraînement continu d'AfriqueLLM (Yu et al., 2026), qui ont également observé une amélioration de la TA via l'apprentissage par suivi d'instructions SFT.

TranslatePsy-AfriSLM Nos données s'avèrent être un contributeur puissant pour la TA des langues africaines. Elles combinent l'échelle et la qualité plus efficacement que les sources antérieures, conservent suffisamment de données sous un filtrage strict (Figure 4) et obtiennent des scores QE plus élevés que ceux d'AfriNLLB et du Human Mix (Figure 3). Cela le rend particulièrement efficace pour l’adaptation de la TA aux langues africaines. Les statistiques détaillées de ce mix sont données dans le Tableau 6 en Annexe.

## 5.4 Les SLM peuvent-ils battre les LLM de pointe ?

Dans cette section, nous combinons TranslatePsy-AfriSLM avec Instruct-Mix et Asia-Europe Mix pour améliorer l'utilisabilité dans le monde réel et comparer nos performances avec les résultats des méthodologies connexes.

p08-01.png

Tableau 3 : TranslatePsy-AfriSLM comparé aux LLMs et aux traducteurs spécialisés sur Flores-200, BOUQuET, Smol (SSA-COMET). Résultats complets dans les tableaux 24 et 25.

Africa-IID : le tableau 3 résume les performances de SSA-COMET à travers trois bancs d'essai ; les résultats complets pour les quatre métriques sont rapportés dans les tableaux 24 et 25 (Annexe D). (1) Les LLM à usage général sous-performent, même à l'échelle de pointe. Qwen3.5-122B-A10B est dépassé par notre modèle de 0.8B sur Flores-200, BOUQuET et Smol, suggérant que l'échelle du modèle seule est insuffisante pour la TA des langues africaines. (2) Les modèles de traduction dédiés sont également à la traîne par rapport à nos SLMs. TranslatePsy-AfriSLM-0.8B surpasse AfriNLLB-600M et TranslateGemma-27B dans tous les benchmarks. Notamment, notre modèle de 0.8B dépasse également NLLB-3.3B sur BOUQuET et Smol et l'égale sur Flores-200, malgré l'utilisation d'environ un quart de ses paramètres. Cela démontre que nos données de post-entraînement organisées peuvent produire des SLM de traduction puissants et efficaces. (3) Les LLMs centrés sur l'Afrique réduisent l'écart mais ne peuvent pas égaler nos SLMs. AfriqueGemma-12B et AfriqueQwen-14B restent inférieurs à TranslatePsy-AfriSLM-0.8B sur les benchmarks rapportés, tout en nécessitant beaucoup plus de calcul pour l’entraînement et l’inférence.

Significativité statistique. Les tests de bootstrap appariés confirment que les principaux classements du Tableau 3 sont statistiquement fiables (Annexe E.2). Les résultats montrent que TranslatePsy-AfriSLM-0.8B surpasse significativement des références LLM beaucoup plus grandes dans la plupart des configurations, tandis que TranslatePsy-AfriSLM-2B dépasse systématiquement les modèles NLLB dédiés. Nous observons également des gains statistiquement significatifs de TranslatePsy-AfriSLM-0.8B à 2B et 4B.

p08-02.png

Figure 6: Performance de Africa-OOD (SSA-COMET). Qwen3.5-2B versus TranslatePsy-AfriSLM-2B. Les scores sont moyennés sur les directions de traduction et tous les ensembles de données.

Circularité de la métrique Puisque nos données d'ajustement fin ont été filtrées à l'aide d'estimateurs de qualité qui se chevauchent avec nos métriques d'évaluation, nous reconnaissons le potentiel d'un biais d'évaluation circulaire. Afin de garantir que cela ne fausse pas artificiellement les classements des modèles, nous confirmons que les métriques lexicales réservées (chrF++ et spBLEU) corrèlent fortement avec nos métriques d'évaluation principales (Tableau 4). À travers les classements des systèmes, les métriques neuronales et de surface évoluent en alignement étroit (tous p ≪ 0,001). Parce que ces classements se maintiennent sous des métriques extérieures à la famille de filtrage, nos gains de performance sont très peu susceptibles d'être un artefact d'optimisation spécifique à la métrique.

p08-03.png

Tableau 4 : Matrice de corrélation de Spearman (ρ).

Nous présentons des preuves supplémentaires contre toute distorsion de classement par le biais de l'évaluation de TranslatePsy-AfriSLM-2B contre NLLB-3.3B et TranslateGemma-27B en utilisant LLM-as-a-judge. Nous avons utilisé deux modèles de pointe, GPT-5.5 et Claude Opus 4.8, pour fournir une évaluation sémantique indépendante de la performance du modèle. Pour chaque paire de langues, nous avons sélectionné au hasard 100 phrases de l'ensemble de test BOUQuET pour lesquelles les trois modèles évalués avaient des sorties différentes. Nous avons demandé aux juges LLM d'effectuer des évaluations par paire, soit 300 évaluations pour chaque paire de langues et chaque juge. La figure 7 trace le nombre de fois où chaque moteur a été classé #1, #2 ou #3, pour toutes les paires de langues vers l'anglais et depuis l'anglais (1900 phrases dans chaque direction). La figure 7 montre que les classements correspondent aux classements des métriques d'évaluation automatique (tableaux 24 et 25). Les détails complets (y compris par langue) sont présentés dans §E.4.

p09-01.png

Figure 7 : Résultats de LLM-as-a-judge. Montrant le nombre de fois où chaque modèle a été classé #1 (teinte plus foncée), #2 (teinte plus claire) ou #3 (écart jusqu'à la ligne pointillée) pour les paires de langues vers-l'anglais et depuis-l'anglais.

Nous utilisons ce sous-ensemble de huit langues pour évaluer si l'entraînement sur nos 19 langues cibles permet un transfert interlingue de TA vers des langues non vues. Sous SSA-COMET, TranslatePsy-AfriSLM-2B s'améliore par rapport à Qwen3.5-2B sur les huit langues non vues, avec des gains particulièrement importants pour les langues à faibles ressources telles que Sepedi, Bambara et Akan, comme le montre la figure 6. D'autres analyses par langue montrent des tendances similaires pour COMET-22, MetricX et chrF++ (Figure 12; Annexe D.1). Ces résultats suggèrent un transfert interlingue significatif au-delà des données d'entraînement, mais moins uniforme que les gains IID.

Oubli catastrophique Nous incluons le mélange Asie-Europe (§3.4) pour atténuer l'oubli catastrophique sur les langues non africaines. La figure 8 montre que SFT sans ces données provoque une dégradation substantielle sur les langues asiatiques et européennes, notamment sous MetricX (−86,0 %). L'ajout de notre mélange Asie-Europe réduit cela à −10,3 % et atténue également la dégradation mesurée par COMET-22, SSA-COMET et chrF++. Ces résultats indiquent que les données parallèles non africaines aident à préserver une capacité de traduction multilingue plus large sans sacrifier les performances sur Africa-IID ; en fait, nous observons une légère amélioration sur les paires Africa-IID (Annexe C).

p09-02.png

Figure 8 : Oubli catastrophique sur 38 langues asiatiques et européennes. Les barres montrent le pourcentage de variation par rapport à la référence après SFT, avec/sans le mélange.

## 6 Conclusions

Nous avons introduit TranslatePsy-AfriSLM, une investigation complète de la curation des données d'entraînement visant à améliorer la traduction automatique pour 19 langues d'Afrique subsaharienne. Nos résultats aboutissent à deux conclusions principales : 1) La combinaison de plusieurs métriques QE avec une normalisation robuste du score z̄, et la notation des exemples dans la même direction que l’entraînement, donnent un filtrage plus cohérent que s’appuyer sur une seule métrique. Cela nous permet de réduire le nombre de jetons d'entraînement jusqu'à 96% tout en maintenant des performances comparables, 2) Dans la gamme des jetons 1B-50B, les données synthétiques filtrées dominent la frontière Pareto qualité-efficacité, tandis que les données open source semblent être saturées tôt en raison de limitations de qualité. Compte tenu de la pénurie actuelle de données parallèles open source de haute qualité pour la TA en langues africaines, la génération synthétique filtrée semble être la voie la plus pratique à suivre. Guidés par ces résultats, nous avons post-entraîné les SLM de TranslatePsy-AfriSLM sur nos données de la plus haute qualité, surpassant des modèles beaucoup plus grands, y compris TranslateGemma-27B et Qwen3.5-122B-A10B, avec aussi peu que 0,8B de paramètres. Nous mettons nos données à disposition open source pour soutenir les travaux futurs visant à faire de la TA des langues africaines une capacité par défaut dans les modèles multilingues.

## Limites

La nécessité d'une évaluation humaine. Une constatation notable qui justifie de futures recherches est le défi de déterminer la qualité absolue de la traduction pour les langues africaines. En utilisant les estimateurs de qualité sans référence des travaux précédents, il apparaît que nos données TranslatePsy-AfriSLM sont comparables aux paires traduites par des humains en termes de qualité, mais en quantités qui sont des ordres de grandeur plus grandes. Néanmoins, la performance, telle qu'indiquée par les métriques d'évaluation basées sur des références (produites par les mêmes familles de modèles que l'estimation de la qualité), suggère que nous n'avons pas encore atteint la qualité de traduction des langues européennes et asiatiques. Par conséquent, la réalisation d'efforts de mise à l'échelle de données purement quantitatifs en utilisant les outils existants peut se heurter à des limitations de performance absolue inconnues. La ou les raisons de cela ne peuvent être résolues qu'en analysant chaque étape du pipeline [collecte de données et entraînement des modèles d'estimation de la qualité, corrélation avec le jugement humain, collecte de données et entraînement des modèles d'évaluation, leur corrélation avec la vérité terrain], en s'appuyant sur des annotateurs humains experts pour identifier toute erreur ayant la capacité de s'accumuler sur plusieurs étapes lors d'une curation de données à grande échelle. Une cible spécifique pour l'évaluation humaine consiste à étudier l'écart entre les langues couvertes et non couvertes dans les estimateurs QE actuels. Bien que nous filtrions les données d'entraînement sur toutes les paires de langues évaluées dans ce travail, ces estimateurs n'ont été entraînés que sur un sous-ensemble de celles-ci. Une étude sur l'impact du filtrage des langues absentes de l'entraînement QE serait une direction instructive pour les travaux futurs.

## Déclaration éthique

Licences de données Toutes les sources primaires sont open source et publiquement disponibles sous des licences permissives basées sur l'attribution — ODC-By v1.0 (Fine Translations, MADLAD-400) et CC BY 4.0 (MaLA Corpus), ainsi que des agrégats permissifs pour la recherche provenant de OPUS et WMT22. Le mélange synthétique TranslatePsy-AfriSLM sera publié sous la licence CC-BY-NC 4.0, pour une recherche TAL reproductible, sûre et légale dans les langues à ressources limitées.

Représentativité dialectale Le suivi exact du dialecte est indisponible pour nos corpus issus du web ; les modèles peuvent trop refléter les formes écrites standardisées et sous-représenter les dialectes régionaux ou les traditions orales. Nous conseillons d'auditer les modèles entraînés pour une sensibilité localisée avant le déploiement.

Contenu synthétique Dans notre mix « open-source », le corpus Fine Translations est entièrement synthétique. Parce que les grands dépôts Internet impliquent le recyclage, le mélange, la duplication des données, ainsi que certaines corrections et paraphrases basées sur les LLM, une partie inconnue du sous-ensemble « open source » doit être considérée comme au moins partiellement synthétique. Le mix open-source ne sera pas publié en raison de problèmes de licence/provenance.

## Notes

∗ Contribution égale.

1 https://huggingface.co/collections/qvac/translatepsy-afrislm

2 https://huggingface.co/datasets/AfriNLP/AfriNLLB-train

3 https://huggingface.co/Masakhane/africomet-qe-stl-1.1

4 https://huggingface.co/McGill-NLP/ssa-comet-mtl - selon Li et al. (2025), ce modèle obtient de meilleurs résultats que ssa-comet-qe.

5 https://huggingface.co/google/metricx-24-hybrid-xl-v2p6withoutreference.

6 Note : Ces métriques sont utilisées à la fois pour l'estimation de la qualité et l'évaluation basée sur des références. Nous utilisons les noms de manière interchangeable en fonction du contexte local.

7 Nous avons omis les grands modèles spécialisés africains comme AfriqueLLM en tant que backbones parce que TranslatePsy-AfriSLM cible des SLM hautement performants déployables sur des appareils à faible coût. Les AfriqueLLMs commencent à plus de 4 milliards de paramètres, donc le coût d'inférence est probablement prohibitif pour nos utilisateurs visés.

8 Africa-IID : afrikaans (afr), amharique (amh), hausa (hau), igbo (ibo), kinyarwanda (kin), lingala (lin), luganda (lug), malgache (plt/mlg), nyanja (nya), oromo (orm), pidgin nigérian (pcm), shona (sna), somali (som), sotho du sud (sot), swahili (swh/swa), tswana (tsn), wolof (wol), xhosa (xho), yoruba (yor), zoulou (zul); voir https://en.wikipedia.org/wiki/ISO_639-3.

9 Africa-OOD : pidgin nigérian (pcm), arabe soudanais (apd), akan (aka), tamazight (ber), kituba (ktu), bambara (bam), sepedi (nso) et mooré (mos).

10 https://huggingface.co/Unbabel/wmt22-comet-da

11 https://huggingface.co/McGill-NLP/ssa-comet-mtl

12 https://huggingface.co/google/metricx-24-hybrid-xl-v2p6

13 SacreBLEU avec ordre des caractères 6, ordre des mots 2, beta 2, évaluation sensible à la casse, espaces blancs exclus, et lissage epsilon désactivé

14 SacreBLEU utilisant le tokeniseur Flores-200 et son modèle SentencePiece

15 Dans l'annexe, le tableau 21 présente les résultats des mesures et le tableau 22 les tests de signification appariés de bootstrap.

16 Voir l'annexe A.5 pour la préparation des ensembles de données.

17 Le meilleur mélange synthétique, mis en évidence à la Figure 4 (en haut à droite).

18 https://huggingface.co/collections/qvac/translatepsy-afrislm

19 Le découpage de documents et de phrases n'a été effectué que sur les textes sources monolingues à traduire pour la génération de données parallèles synthétiques, car le modèle enseignant n'est pas précis/conçu pour des textes d'entrée de longueur paragraphique.

20 https://huggingface.co/facebook/nllb-200-3.3B

21 https://github.com/OpenNMT/CTranslate2

22 À l'exclusion de notre ensemble d'évaluation (smolsent).

23 https://huggingface.co/datasets/google/smol

24 https://huggingface.co/datasets/Helsinki-NLP/opus-100

25 https://huggingface.co/Unbabel/wmt22-cometkiwi-da

26 Asiatiques : sin, hin, ben, urd, fas, kaz, tur, zho, jpn, kor, vie, tha, ind, msa, fil.

27 Européennes : fra, spa, ita, por, ron, ell, lit, lav, rus, ukr, pol, slk, hrv, ces, srp, bul, deu, swe, isl, dan, nld, hun, fin, est.

## Références

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958–1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Adelani, Dana Ruiter, Jesujoba Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Esther Awokoya, and Cristina España-Bonet. 2021. The effect of domain and diacritics in Yoruba–English neural machine translation. In Proceedings of the 18th Biennial Machine Translation Summit (Volume 1: Research Track), pages 61–75, Virtual. Association for Machine Translation in the Americas.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, Andre N. Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin A. Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire M. Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A few thousand translations go a long way! leveraging pretrained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussà, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. 2022b. Findings of the WMT'22 shared task on large-scale machine translation evaluation for African languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 773–800, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Sabah al azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Shamsuddeen Hassan Muhammad, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Ussen Kimanuka, Kanda Patrick Tshinu, Thina Diko, Siyanda Nxakama, Abdulmejid Tuni Johar, Sinodos Gebre, Muhidin Mohamed, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, et al. 2025. Irokobench: A new benchmark for african languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757.

Jesujoba Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, et al. 2025. AFRIDOC-MT: Document-level MT corpus for African languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27758–27794.

Elie Bakouch, Loubna Ben Allal, Anton Lozhkov, Nouamane Tazi, Lewis Tunstall, Carlos Miguel Patiño, Edward Beeching, Aymeric Roucher, Aksel Joonas Reedi, Quentin Gallouédec, Kashif Rasul, Nathan Habib, Clémentine Fourrier, Hynek Kydlicek, Guilherme Penedo, Hugo Larcher, Mathieu Morlon, Vaibhav Srivastav, Joshua Lochner, Xuan-Son Nguyen, Colin Raffel, Leandro von Werra, and Thomas Wolf. 2025. SmolLM3: smol, multilingual, long-context reasoner. https://huggingface.co/blog/smollm3.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, Koulako Moussa Doumbouya, Djibrila Diane, Solo Farabado Cissé, Edoardo Ferrante, Alessandro Guasoni, Mamadou K. Keita, Sudhamoy DebBarma, Ali Kuzhuget, David Anugraha, Muhammad Ravi Shulthan Habibi, Sina Ahmadi, Mingfei Lau, and Jonathan Eng. 2025. SMOL: Professionally translated parallel data for 115 under-represented languages.

Daniel Deutsch, Eleftheria Briakou, Isaac Caswell, Mara Finkelstein, Rebecca Galor, Juraj Juraska, Geza Kovacs, Alison Lui, Ricardo Rei, Jason Riesa, Shruti Rijhwani, Parker Riley, Elizabeth Salesky, Firas Trabelsi, Stephanie Winkler, Biao Zhang, and Markus Freitag. 2025. WMT24++: Expanding the Language Coverage of WMT24 to 55 Languages & Dialects.

Peter Devine, Mardhiyah Sanni, Farid Adilazuarda, Julieta Gil Loizaga, and Barry Haddow. 2026. Kakugo: Distillation of low-resource languages into small language models.

Kadijatou Diallo, Jonathan Smith, Chinasa T Okolo, Dorcas Nyamwaya, Jonas Kgomo, and Richard Ngamita. 2025. Case studies of AI policy development in Africa. Data & Policy, 7:e15.

Ning Ding, Yulin Chen, Bokai Xu, Yujia Qin, Zhi Zheng, Shengding Hu, Zhiyuan Liu, Maosong Sun, and Bowen Zhou. 2023. Enhancing chat language models by scaling high-quality instructional conversations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 3029–3051, Singapore. Association for Computational Linguistics.

Chris Chinenye Emezue and Bonaventure F. P. Dossou. 2021. MMTAfrica: Multilingual machine translation for African languages. In Proceedings of the Sixth Conference on Machine Translation, pages 398–411, Online. Association for Computational Linguistics.

Mara Finkelstein, Isaac Caswell, Tobias Domhan, Jan-Thorsten Peter, Juraj Juraska, Parker Riley, Daniel Deutsch, Cole Dilanni, Colin Cherry, Eleftheria Briakou, et al. 2026. TranslateGemma technical report. arXiv preprint arXiv:2601.09012.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzman, and Angela Fan. 2021. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Tahmid Hasan, Abhik Bhattacharjee, Md. Saiful Islam, Kazi Mubasshir, Yuan-Fang Li, Yong-Bin Kang, M. Sohel Rahman, and Rifat Shahriyar. 2021. XL-sum: Large-scale multilingual abstractive summarization for 44 languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 4693–4703, Online. Association for Computational Linguistics.

Alejandro Hernández-Cano, Alexander Hägele, Allen Hao Huang, Angelika Romanou, Antoni-Joan Solergibert, Barna Pasztor, Bettina Messmer, Dhia Garbaya, Eduard Frank Ďurech, Ido Hakimi, Juan García Giraldo, Mete Ismayilzada, Negar Foroutan, Skander Moalla, Tiancheng Chen, Vinko Sabolčec, Yixuan Xu, Michael Aerni, Badr AlKhamissi, Ines Altemir Marinas, Mohammad Hossein Amani, Matin Ansaripour, Ilia Badanin, Harold Benoit, Emanuela Boros, Nicholas Browning, Fabian Bösch, Maximilian Böther, Niklas Canova, Camille Challier, Clement Charmillot, Jonathan Coles, Jan Deriu, Arnout Devos, Lukas Drescher, Daniil Dzenhaliou, Maud Ehrmann, Dongyang Fan, Simin Fan, Silin Gao, Miguel Gila, María Grandury, Diba Hashemi, Alexander Hoyle, Jiaming Jiang, Mark Klein, Andrei Kucharavy, Anastasiia Kucherenko, Frederike Lübeck, Roman Machacek, Theofilos Manitaras, Andreas Marfurt, Kyle Matoba, Simon Matrenok, Henrique Mendoncça, Fawzi Roberto Mohamed, Syrielle Montariol, Luca Mouchel, Sven Najem-Meyer, Jingwei Ni, Gennaro Oliva, Matteo Pagliardini, Elia Palme, Andrei Panferov, Léo Paoletti, Marco Passerini, Ivan Pavlov, Auguste Poiroux, Kaustubh Ponkshe, Nathan Ranchin, Javi Rando, Mathieu Sauser, Jakhongir Saydaliev, Muhammad Ali Sayfiddinov, Marian Schneider, Stefano Schuppli, Marco Scialanga, Andrei Semenov, Kumar Shridhar, Raghav Singhal, Anna Sotnikova, Alexander Sternfeld, Ayush Kumar Tarun, Paul Teiletche, Jannis Vamvas, Xiaozhe Yao, Hao Zhao Alexander Ilic, Ana Klimovic, Andreas Krause, Caglar Gulcehre, David Rosenthal, Elliott Ash, Florian Tramèr, Joost VandeVondele, Livio Veraldi, Martin Rajman, Thomas Schulthess, Torsten Hoefler, Antoine Bosselut, Martin Jaggi, and Imanol Schlag. 2025. Apertus: Democratizing Open and Compliant LLMs for Global Language Environments. https://arxiv.org/abs/2509.14233.

Kahabi Ganka Isangula. 2025. Navigating barriers: Challenges and strategies for adopting artificial intelligence in qualitative research in low-income African contexts. Tanzania Journal of Health Research, 25(3):2048–2059.

Shaoxiong Ji, Zihao Li, Indraneil Paul, Jaakko Paavola, Peiqin Lin, Pinzhen Chen, Dayyán O'Brien, Hengyu Luo, Hinrich Schütze, Jörg Tiedemann, and Barry Haddow. 2024. EMMA-500: Enhancing massively multilingual adaptation of large language models. arXiv preprint 2409.17892.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431. Association for Computational Linguistics.

Juraj Juraska, Daniel Deutsch, Mara Finkelstein, and Markus Freitag. 2024. MetricX-24: The Google submission to the WMT 2024 metrics shared task.

In Proceedings of the Ninth Conference on Machine Translation, pages 492–504, Miami, Florida, USA. Association for Computational Linguistics.

Juraj Juraska, Mara Finkelstein, Daniel Deutsch, Aditya Siddhant, Mehdi Mirzazadeh, and Markus Freitag. 2023. MetricX-23: The Google Submission to the WMT 2023 Metrics Shared Task. In Proceedings of the Eighth Conference on Machine Translation, pages 756–767, Singapore. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. MADLAD-400: A multilingual and document-level large audited dataset.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China. Association for Computational Linguistics.

Abdul Feroz Maluleke. 2025. AI adoption in African higher education: A systematic review of benefits and ethical implications. Interdisciplinary Journal of Education Research, 7(2):a05–a05.

Yasmin Moslem, Aman Kassahun Wassie, and Amanuel Gizachew Abebe. 2026. AfriNLLB: Efficient translation models for African languages. In Proceedings of the 7th Workshop on African Natural Language Processing (AfricaNLP 2026), pages 281–292, Rabat, Morocco. Association for Computational Linguistics.

Mayssaa Moukatib and Ahmed Ben Seddik. 2026. The the role of AI in translator training: Assessing AI's influence on translation education and professional training. International Journal of Linguistics and Translation Studies, 7(1):136–151.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ayele, Saif M Mohammad, and Meriem Beloucif. 2023. SemEval-2023 task 12: Sentiment analysis for African languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 2319–2337, Toronto, Canada. Association for Computational Linguistics.

NVIDIA. 2024. Nemo curator: Gpu-accelerated data curation for training ai models.

Stella Chinelo Nwagbala, Francisca Nkiruka Ezeanokwasa, Raphael Nwachukwu, Ngozi Justina Uzodike, and Ogechukwu Pauline Nwosu. 2025. AI adoption and sustainability of SMES in Africa: Opportunities and challenges. International Journal of Science and Research Archive, 14(1):467–475.

Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz DIOP, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen H. Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Aremu Anuoluwapo, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amuok, Ruqayya Nasir Iro, and Sonia Adhiambo. 2023. AfriQA: Cross-lingual open-retrieval question answering for African languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 14957–14972, Singapore. Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Team Olmo, Allyson Ettinger, Amanda Bertsch, Bailey Kuehl, David Graham, David Heineman, Dirk Groeneveld, Faeze Brahman, Finbarr Timbers, Hamish Ivison, Jacob Morrison, Jake Poznanski, Kyle Lo, Luca Soldaini, Matt Jordan, Mayee Chen, Michael Noukhovitch, Nathan Lambert, Pete Walsh, Pradeep Dasigi, Robert Berry, Saumya Malik, Saurabh Shah, Scott Geng, Shane Arora, Shashank Gupta, Taira Anderson, Teng Xiao, Tyler Murray, Tyler Romero, Victoria Graf, Akari Asai, Akshita Bhagia, Alexander Wettig, Alisa Liu, Aman Rangapur, Chloe Anastasiades, Costa Huang, Dustin Schwenk, Harsh Trivedi, Ian Magnusson, Jaron Lochner, Jiacheng Liu, Lester James V. Miranda, Maarten Sap, Malia Morgan, Michael Schmitz, Michal Guerquin, Michael Wilson, Regan Huff, Ronan Le Bras, Rui Xin, Rulin Shao, Sam Skjonsberg, Shannon Zejiang Shen, Shuyue Stella Li, Tucker Wilde, Valentina Pyatkin, Will Merrill, Yapei Chang, Yuling Gu, Zhiyuan Zeng, Ashish Sabharwal, Luke Zettlemoyer, Pang Wei Koh, Ali Farhadi, Noah A. Smith, and Hannaneh Hajishirzi. 2025. Olmo 3.

Mich-Seth Owusu. 2025. Afri code datasets collection.

A collection of datasets featuring coding conversations translated into 55 African languages.

Guilherme Penedo, Hynek Kydlíček, Amir Hossein Kargaran, and Leandro von Werra. 2026. Finetranslations. https://huggingface.co/datasets/HuggingFaceFW/finetranslations.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Ricardo Rei, José G. C. de Souza, Duarte Alves, Chrysoula Zerva, Ana C Farinha, Taisiya Glushkova, Alon Lavie, Luisa Coheur, and André F. T. Martins. 2022a. COMET-22: Unbabel-IST 2022 submission for the metrics shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 578–585, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Ricardo Rei, Marcos Treviso, Nuno M. Guerreiro, Chrysoula Zerva, Ana C Farinha, Christine Maroti, José G. C. de Souza, Taisiya Glushkova, Duarte Alves, Luisa Coheur, Alon Lavie, and André F. T. Martins. 2022b. CometKiwi: IST-unbabel 2022 submission for the quality estimation shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 634–645, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Nipun Sadvilkar and Mark Neumann. 2020. PySBD: Pragmatic sentence boundary disambiguation. In Proceedings of Second Workshop for NLP Open Source Software (NLP-OSS), pages 110–114, Online. Association for Computational Linguistics.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F. Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, Mike Zhang, Ramith Hettiarachchi, Joseph Wilson, Marina Machado, Luisa Souza Moura, Dominik Krzemiński, Hakimeh Fadaei, Irem Ergün, Ifeoma Okoh, Aisha Alaagib, Oshan Mudannayake, Zaid Alyafeai, Vu Minh Chien, Sebastian Ruder, Surya Guthikonda, Emad A. Alghamdi, Sebastian Gehrmann, Niklas Muennighoff, Max Bartolo, Julia Kreutzer, Ahmet Üstün, Marzieh Fadaee, and Sara Hooker. 2024. Aya dataset: An open-access collection for multilingual instruction tuning.

Samuel Ssemugabi. 2025. The role of AI in modern language translation and its societal applications: A systematic literature review. In Southern African Conference for Artificial Intelligence Research, pages 390–404, Cham. Springer.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv: 2207.04672.

Qwen Team. 2026. Qwen3.5: Accelerating productivity with native multimodal agents.

The Omnilingual MT Team, Belen Alastruey, Niyati Bafna, Andrea Caciolai, Kevin Heffernan, Artyom Kozhevnikov, Christophe Ropers, Eduardo Sánchez, Charles-Eric Saint-James, Ioannis Tsiamas, Chierh Cheng, Joe Chuang, Paul-Ambroise Duquenne, Mark Duppenthaler, Nate Ekberg, Cynthia Gao, Pere Lluís Huguet Cabot, João Maria Janeiro, Jean Maillard, Gabriel Mejia Gonzalez, Holger Schwenk, Edan Toledo, Arina Turkatenko, Albert Ventayol-Boada, Rashel Moritz, Alexandre Mourachko, Surya Parimi, Mary Williamson, Shireen Yates, David Dale, and Marta R. Costa-jussà. 2026. Omnilingual MT: Machine translation for 1,600 languages.

Jörg Tiedemann. 2012. Parallel data, tools and interfaces in OPUS. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2214–2218, Istanbul, Turkey. European Language Resources Association (ELRA).

Kosei Uemura, Miaoran Zhang, and David Ifeoluwa Adelani. 2026. AfriMTEB and AfriE5: Benchmarking and adapting text embedding models for African languages. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3697–3717, Rabat, Morocco. Association for Computational Linguistics.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, et al. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023, Mexico City, Mexico. Association for Computational Linguistics.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, et al. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

Hao Yu, Tianyi Xu, Michael A Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How data mixing and model architecture impact continued pre-training for African languages. arXiv preprint arXiv:2601.06395.

Biao Zhang, Philip Williams, Ivan Titov, and Rico Sennrich. 2020. Improving massively multilingual neural machine translation and zero-shot translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1628–1639, Online. Association for Computational Linguistics.

Mao Zheng, Zheng Li, Bingxin Qu, Mingyang Song, Yang Du, Mingrui Sun, and Di Wang. 2025. Hunyuan-MT technical report. arXiv preprint arXiv:2509.05209.

## A Annexe

## A.1 Mélanges synthétiques et open-source

Les corpus composant ces mélanges sont décrits au §3.1. Ici, nous donnons plus de détails sur les étapes de traitement et les statistiques des données. Les étapes de prétraitement (jusqu'à la décontamination) ont été mises en œuvre avec NeMo Curator (NVIDIA, 2024). Dans les tableaux 5 et 6, "Clean" signifie avant la déduplication, "Preproc" après la décontamination, "Filtered" après le filtrage QE, et "Bidir." après l'expansion bidirectionnelle.

## Étapes de traitement:

1. Découpage de documents : a divisé les documents en paragraphes (découpage aux sauts de ligne).

2. Nettoyage: suppression des artefacts Unicode, des nouvelles lignes supplémentaires, du balisage et des URL.

3. Identification de la langue : via AfroLID (Adebara et al., 2022) pour les langues africaines et fastText (Joulin et al., 2017) pour l'anglais.

4. Fractionnement des phrases: a été effectué à l’aide de pySBD (Sadvilkar et Neumann, 2020).

5. Filtrage : suppression du contenu non alphanumérique et du texte boilerplate.

6. Déduplication: avec correspondance exacte et floue.

7. Décontamination de l'ensemble d'évaluation : suppression des phrases similaires à nos ensembles de test (§A.6).

8. Génération de données synthétiques Les données monolingues (§3.1) ont été traduites avec le modèle NLLB-3.3B, décodées avec le décodeur c-translate2 avec une quantification "int8_float16" et une taille de faisceau de 3. Nous avons écarté le modèle 54B MoE car l'architecture MoE n'est pas supportée par les décodeurs rapides.

9. Estimation de la qualité (QE) : Pour les données open source, l'entrée de l'étape QE est le texte parallèle pré-traité. Pour les données synthétiques, il s'agit du texte source monolingue pré-traité ainsi que de sa traduction. Pour chaque paire, les scores de MetricX, AfriCOMET, SSA-COMET et le z-score ont été calculés dans les directions source-cible et cible-source. Un filtrage aligné a été appliqué (§3.2), et les paires avec un score z inférieur au seuil ont été écartées.

p15-01.png

Tableau 5: Open-Source mix (nombre de lignes en milliers).

## A.2 Mix Humain

Nous avons compilé 352 582 phrases parallèles de haute qualité traduites par des humains et axées sur les langues africaines à partir d’AfriDOC-MT (Alabi et al., 2025) et de SMOL (Caswell et al., 2025). Le tableau 9 résume les statistiques de haut niveau. Le sous-ensemble SmolDoc de SMOL a été aplati en paires de phrases au niveau des phrases.

## Étapes de traitement:

1. Expansion bidirectionnelle : Les deux directions (eng→xx et xx→eng) ont été utilisées pour l'entraînement.

2. Déduplication exacte globale: les paires identiques ont été supprimées.

3. Décontamination de l'ensemble d'évaluation : Suppression des phrases similaires à nos données d'évaluation.

4. Déduplication approximative globale : MinHash appliqué pour supprimer les exemples similaires.

p15-02.png

Tableau 9 : Résumé du filtrage pour les traductions humaines.

## A.3 Instruct Mix

Afri-Instruct Mix Ce jeu de données est un mélange hétérogène de données d'instructions ouvertes agrégées à partir de 11 jeux de données publics disponibles sur HuggingFace (Singh et al., 2024; Taori et al., 2023; Devine et al., 2026; Owusu, 2025; Muhammad et al., 2023; Adelani et al., 2023; Ogundepo et al., 2023; Adelani et al., 2025; Ojo et al., 2025; Hasan et al., 2021; Ding et al., 2023). Le tableau 10 résume chaque source de données. Le mélange final contient 2 306 800 exemples conçus pour maintenir/étendre les capacités essentielles de suivi d'instructions à la TA en langues africaines, par exemple les instructions ouvertes et les données de chat, qui fournissent 1 553 944 exemples (67,36 %), suivies des données d'assistance au code avec 521 389 exemples (22,60 %). Des portions plus petites proviennent de la classification et d'autres tâches de prédiction structurée avec 123 448 exemples (5,35 %), du résumé automatique et de la génération de titres avec 74 581 exemples (3,23 %), et des systèmes de questions-réponses ainsi que de la QA interlingue avec 33 438 exemples (1,45 %).

p16-01.png

Tableau 6 : Synthetic-Mix : c'est-à-dire les données d'entraînement de TranslatePsy-AfriSLM par langue (nombre de lignes en milliers).

p16-02.png

Tableau 7 : Qualité de traduction avec des métriques de QE individuelles versus unifiées sur l'ensemble de test Flores-200.

p16-03.png

Tableau 8 : Qualité de traduction avec des métriques de QE individuelles versus unifiées sur l'ensemble de test Smol.

## Étapes de traitement:

1. Normalisation du format: Chaque jeu de données a été converti en un format de chat à plusieurs tours avec des rôles système, utilisateur et assistant. Des invites de système appropriées ont été ajoutées (par exemple, "Vous êtes un classifieur de sentiment" pour AfriSenti, "Vous êtes un assistant de résumé automatique" pour XLSum), etc.

2. Filtrage de la qualité : Les échantillons avec des messages utilisateur ou assistant vides ont été supprimés.

3. Expansion de la tâche : AfriQA a été étendu à trois types de tâches : des paires de traduction automatique, des QA monolingues et des QA interlingues, triplant ainsi son nombre effectif d'échantillons.

4. Échantillonnage: Pour les ensembles de données Afri-Code, un maximum de 30 000 échantillons par langue ont été échantillonnés au hasard pour réduire la répétition.

p16-04.png

Tableau 10: Sources de données pour le mix de données Afri-Instruct.

Des exemples supplémentaires d'entraînement suivant l'instruction (principalement centrés sur l'anglais) proviennent de deux jeux de données HuggingFace publics : smoltalk2, les données post-entraînement de SmolLM3 (Bakouch et al., 2025) et Dolci-Instruct, les données d'ajustement fin supervisé d'OLMO-3 (Olmo et al., 2025). Le tableau 11 résume chaque source de données. La déduplication exacte a supprimé 85 982 exemples. En raison de l'exclusion des données de raisonnement dans l'entraînement de TranslatePsy-AfriSLM, il ne conserve pas la capacité de « pensée » de son modèle de base.

## Étapes de traitement:

1. Normalisation du format : Les ensembles de données ont été convertis en un format de discussion unifié. Une invite système ("Vous êtes un assistant utile.") a été ajoutée aux conversations de Dolci-Instruct.

2. Déduplication exacte : Des exemples identiques ont été supprimés.

p17-01.png

Tableau 11 : Sources de données pour le mélange General Instruct.

## A.4 Mélange Asie-Europe

Afin d'atténuer l'oubli catastrophique, nous avons inclus une large sélection de 38 langues à ressources moyennes-élevées issues de OPUS-100 (Zhang et al., 2020; Tiedemann, 2012). Le jeu de données final comprend 24 114 303 phrases parallèles. Nous n’utilisons que les paires en → xx car la direction xx → en est robuste pour le post-entraînement de langues africaines à grande échelle. L'inclusion de ces données a un impact négligeable sur la qualité de traduction des langues africaines, tandis qu'elle joue un rôle crucial dans la préservation des performances des langues asiatiques et européennes (Appendice C). Le tableau 12 fournit un sommaire global, tandis que le tableau 13 résume les statistiques par langue.

## Étapes de traitement:

1. Filtrage de la qualité : Seuls les échantillons ayant un score COMET bidirectionnel moyen (Rei et coll., 2022b) ≥ 0,6 ont été filtrés.

2. Déduplication approximative : MinHash a été appliqué en utilisant 128 permutations et une similarité de Jaccard de 0,8 sur les 4-grammes de caractères.

3. Décontamination de l'ensemble d'évaluation : Les phrases similaires à nos ensembles d'évaluation ont été supprimées.

4. Déduplication approximative globale: la déduplication BPE-unigramme MinHash (256 permutations, seuil Jaccard 0,8) a été appliquée globalement pour supprimer des exemples similaires.

## A.5 AfriNLLB

Nous appliquons uniquement la décontamination des données de test et la déduplication approximative minimale, voir le tableau 14.

p17-02.png

Tableau 12 : Résumé du filtrage pour le mélange Europe/Asie.

p17-03.png

Tableau 13: Statistiques linguistiques pour les données Asie-Europe.

## Étapes de traitement:

1. Déduplication approximative : MinHash a été appliqué en utilisant 128 permutations et une similarité de Jaccard de 0,8 sur les 4-grammes de caractères.

2. Décontamination de l'ensemble d'évaluation : Les phrases similaires à nos ensembles d'évaluation ont été supprimées.

p17-04.png

Tableau 14 : Étapes de prétraitement d'AfriNLLB.

## A.6 Décontamination des données

Dans le cadre de nos étapes de prétraitement essentielles, nous purgeons nos données d'entraînement contre toutes les phrases, langues et divisions de jeu de données d'évaluation, totalisant plus de 850K phrases. Nous avons utilisé une déduplication BPE-unigram (Qwen3.5) MinHash (LSH) avec un seuil de similarité Jaccard de 0,9 pour filtrer les données d'entraînement au niveau de la phrase individuelle plutôt qu'au niveau de la paire, afin de permettre la détection la plus granulaire possible.

## B Configuration expérimentale supplémentaire

## B.1 Invite de traduction

Les exemples d'entraînement et d'évaluation étaient structurés comme le montre la Figure 9, où SOURCE_LANG et TARGET_LANG désignent les noms des langues source et cible, tandis que SOURCE_TEXT et TARGET_TEXT représentent les textes d'entrée/sortie dans chaque langue, respectivement. Enfin, un modèle de discussion propre au modèle a été appliqué.

p18-patch01.png

Figure 9 : Modèle de prompt pour l'entraînement et l'évaluation.

p18-01.png

Tableau 15 : Configuration d'invite et de décodage par famille de référence.

## B.2 Invite et décodage de référence

Nous utilisons des configurations d'invite et de décodage adaptées au modèle plutôt qu'une configuration unique sur tous les systèmes (tableau 15). Les LLMs généralistes ajustés par instructions, y compris le nôtre, utilisent leurs modèles de chat natifs avec la réflexion désactivée et l'invite de traduction de la Figure 9, tandis que les modèles de traduction spécialisés suivent leurs formats d'invite et de décodage correspondants. Les invites ne comprenaient pas d'exemples few-shot, à l'exception des modèles AfriqueLLM, qui sont des modèles de base et recommandent explicitement d'utiliser des exemples 5-shot dans leurs instructions. Dans ce cas, les exemples ont été sélectionnés au hasard à partir de la partition dev de Flores-200 (celle utilisée pour l'évaluation est devtest). Nous évaluons la sensibilité des principaux résultats à des choix alternatifs d'invite et de décodage dans l'Appendice E.1.

## B.3 Hyperparamètres d'entraînement

Optimisation. L'ajustement fin complet utilise un taux d'apprentissage maximal de 1,25 × 10<sup>−5</sup> ; AdamW fusionné, un programme linéaire avec 1 % d'échauffement, un rognage de gradient à 1,0 et des points de contrôle de gradient, avec une taille de lot globale de 256.

Formatage des données. Tous les échantillons d'entraînement sont d'abord convertis au format d'invite de traduction présenté dans la Figure 9, puis enveloppés avec le modèle de discussion propre au modèle. Les séquences dépassant 2 048 tokens sont filtrées, et les échantillons restants sont regroupés via le meilleur ajustement décroissant.

Infrastructure. Toutes les expériences utilisent PyTorch, HuggingFace Transformers, TRL et DeepSpeed ZeRO-2 en bfloat16 sur 32 GPU NVIDIA H100.

## C Analyse de l'oubli catastrophique

Nous analysons ensuite si le mélange Asie-Europe atténue l'oubli catastrophique sur les langues non africaines sans compromettre la performance de la TA en langue africaine. Le mélange contient des données parallèles bidirectionnelles entre l'anglais et les langues non africaines, couvrant à la fois les groupes linguistiques asiatiques et européens.

La figure 10 montre que l'ajustement fin sans le mélange Asie-Europe dégrade substantiellement les performances sur les paires de langues asiatiques et européennes, indiquant un oubli catastrophique en dehors de la distribution d'entraînement des langues africaines. L'ajout du mélange réduit systématiquement cette dégradation dans toutes les métriques et les deux groupes de langues. Par exemple, la baisse de MetricX-24 est réduite de −95,1 % à −16,8 % pour les langues asiatiques et de −81,0 % à −6,7 % pour les langues européennes. Cette rétention ne se fait pas au détriment de la performance Africa-IID: les modèles avec et sans le mélange Asie-Europe obtiennent des gains presque identiques sur les paires de langues africaines pour toutes les mesures. Nous conservons donc le mélange Asie-Europe dans la recette finale TranslatePsy-AfriSLM, non pas pour améliorer directement la TA des langues africaines, mais pour préserver la traduction multilingue plus large tout en maintenant les gains sur le groupe Afrique-IID.

## D Résultats supplémentaires

## D.1 Analyse des performances par langue

Africa-IID : La figure 11 présente les résultats par langue sur le banc d'essai Africa-IID BOUQuET, en faisant la moyenne des scores dans les deux directions eng-xx et xx-eng. TranslatePsy-AfriSLM-2B s'améliore constamment par rapport à la référence Qwen3.5-2B dans les 19 langues intra-distribution et les quatre métriques d'évaluation. Les gains les plus importants apparaissent pour les langues à faible score de référence comme l'oromo, le malgache, le lingala, le tswana et le zoulou, tandis que l'afrikaans montre des gains plus faibles en raison de son score de référence plus élevé.

p19-01.png

Figure 10 : Effet du mélange Asie-Europe sur l'oubli catastrophique et la performance sur les paires de langues africaines-IID. Les barres montrent le pourcentage de changement par rapport à la référence Qwen3.5-2B après SFT. Le mélange Asie-Europe réduit considérablement la dégradation sur les paires de langues asiatiques et européennes tout en préservant des gains presque identiques sur les paires de langues africaines-IID.

p19-02.png

Tableau 16 : Couverture linguistique d'AFRICA-OOD par ensemble d'évaluation. Le nombre de directions compte à la fois les directions eng-vers-xx et xx-vers-eng.

Africa-OOD : La figure 12 présente les résultats pour les langues Africa-OOD exclues de l'ajustement fin. Parce que Flores-200, BOUQuET et Smol couvrent différents sous-ensembles de langues OOD, les scores sont moyennés sur les deux directions et les ensembles d'évaluation disponibles, comme résumé dans le tableau 16. Bien que les langues hors distribution soient exclues de l'ajustement fin, TranslatePsy-AfriSLM-2B améliore encore les performances globales, suggérant un transfert significatif au-delà des langues observées lors de l'ajustement fin. Les gains les plus importants apparaissent pour le Sepedi, le Bambara, l'Akan et le Mooré, tandis que les améliorations sont plus petites et plus hétérogènes que dans le cadre IID, avec certaines régressions spécifiques aux métriques pour le pidgin nigérian, l'arabe soudanais et le tamazight.

## D.2 Traduction zero-shot entre langues africaines

Nos données d'entraînement consistent uniquement en paires synthétiques anglais↔langues africaines (en↔xx) ; ainsi, les directions de traduction directes d'une langue africaine vers une autre langue africaine (xx→yy) ne sont jamais observées pendant l'entraînement. Nous évaluons si les améliorations obtenues à partir de notre pipeline d'entraînement se transfèrent à ces directions non observées, un contexte de traduction important mais négligé.

Nous évaluons sur BOUQuET dans les 20 directions ordonnées (5×4) parmi cinq langues africaines à haut niveau de ressources servant de plaques tournantes : le swahili (swh), le haoussa (hau), le yoruba (yor), le zoulou (zul) et l'amharique (amh). Le tableau 18 rapporte les résultats moyens sur les 20 directions, tandis que le tableau 19 fournit les scores SSA-COMET par direction pour TranslatePsy-AfriSLM-4B.

Malgré l'absence de paires d'entraînement directes entre langues africaines, TranslatePsy-AfriSLM-4B obtient les meilleures performances globales sur les quatre métriques, surpassant les références les plus solides parmi les LLM à usage général, les modèles de traduction dédiés et les modèles spécialisés dans les langues africaines. Ces résultats suggèrent que les gains de notre pipeline d'entraînement se transfèrent au-delà des directions en↔xx observées pendant l'entraînement vers des directions de traduction entre langues africaines non vues.

## E Évaluation supplémentaire et robustesse

## E.1 Sensibilité à l'invite et au décodage

Pour évaluer si nos comparaisons de référence sont sensibles aux choix d'invite ou de décodage, nous évaluons trois variantes chacune pour Qwen3.5-27B et TranslateGemma-27B sur 10 paires de langues Flores-200 SSA (Tableau 20). Pour Qwen3.5-27B, nous comparons l'invite par défaut avec des variantes minimales et structurées. Pour TranslateGemma-27B, nous comparons la configuration gourmande officielle à l'échantillonnage et à une invite générique de complétion simple sans le modèle de chat. Parmi ces variantes, les différences maximales sont de 0.2 COMET-22, 0.7 SSA-COMET, 0.19 MetricX, et 1.4 chrF++. Surtout, l'ordre de la table principale reste inchangé, et TranslateGemma-27B reste parmi les références les plus fortes dans toutes les configurations testées. Ces résultats indiquent que nos comparaisons de référence sont robustes aux variations d'invite et de décodage considérées ici.

p20-01.png

Tableau 17 : Valeurs de seuil et nombres de tokens d'entraînement pour chaque source de données, configuration et niveau de filtrage (pour les jeux de données représentés dans la Figure 4). Comme le seuil peut varier en fonction du mélange de données et de la direction de la langue, et que topN modifie le seuil effectif, la valeur indiquée est une moyenne pondérée par le nombre de paires d'exemples à chaque seuil réel. La configuration en gras indique le mélange de données TranslatePsy-AfriSLM utilisé pour l'entraînement final.

p20-02.png

Tableau 18 : Résultats de traduction de langue africaine vers langue africaine sur BOUQuET, moyennés sur les 20 directions parmi les cinq langues pivots les plus riches en ressources (swh, hau, yor, zul, amh). Aucune de ces directions xx→yy n'apparaît dans l'entraînement (zero-shot). Meilleur par colonne en gras.

## E.2 Significativité statistique (Bootstrap)

Nous évaluons la significativité statistique en utilisant le rééchantillonnage bootstrap apparié sur des paires de phrases. Pour chaque paire de modèles, ensemble de données et mesure, nous alignons les directions de traduction communes, associons les scores au niveau de la phrase et tirons B = 10 000 échantillons bootstrap avec remplacement. Nous rapportons ∆ comme la différence de score moyen et calculons p comme la fraction des échantillons bootstrap qui ne soutiennent pas la direction observée de l'amélioration. Pour MetricX, les scores plus bas sont meilleurs ; pour toutes les autres métriques, les scores plus élevés sont meilleurs.

p20-03.png

Tableau 19 : SSA-COMET par direction (↑) pour TranslatePsy-AfriSLM-4B sur BOUQuET Traduction de langue africaine vers une langue africaine. Les lignes sont les langues source, les colonnes sont les langues cibles ; le modèle n'est jamais entraîné sur une paire xx→yy.

p20-04.png

Tableau 20 : Sensibilité aux variantes d'invite/décodage sur 10 paires Flores-200 SSA. L'ordre du tableau principal reste inchangé dans toutes les configurations.

Le tableau 23 montre que les principaux classements sont très stables selon les bancs d'essai et les mesures. TranslatePsy-AfriSLM-0.8B surpasse considérablement le bien plus grand modèle généraliste Qwen3.5-122B sur SSA-COMET, MetricX, et chrF++, et reste compétitif sur COMET-22. Il surpasse également constamment TranslateGemma-27B et AfriqueGemma-12B dans tous les paramètres rapportés. Face à NLLB, TranslatePsy-AfriSLM-0.8B est compétitif mais contrasté, tandis que TranslatePsy-AfriSLM-2B surpasse significativement à la fois NLLB-1.3B et NLLB-3.3B dans chaque combinaison banc d'essai–métrique. Au sein de la famille TranslatePsy-AfriSLM, la mise à l'échelle de 0,8B à 2B et de 2B à 4B donne des gains monotones et statistiquement significatifs. Globalement, les résultats bootstrap confirment que les améliorations observées sont stables sous un rééchantillonnage par paires au niveau des phrases plutôt que d'être dues au bruit d'évaluation.

p21-01.png

Tableau 21 : Qualité de la traduction avec QE individuel versus QE unifié pour la traduction anglais-africain.

p21-02.png

Tableau 22 : Tests de significativité appariés pour l'ablation des métriques QE (B = 10 000). ∆ est z̄ moins le filtre individuel. Le bleu/rouge indique une meilleure/pire performance de z̄ (plus bas est meilleur pour MetricX) ; le gras indique p ≥ 0,05.

## E.3 Robustesse de la sélection de la métrique QE

Nous appliquons la même procédure de bootstrap apparié à l'ablation du filtre QE dans le §5.1 et le tableau 21, en comparant le filtre z̄ unifié à chaque estimateur individuel (SSA-COMET, AfriCOMET et MetricX) sur BOUQuET, Flores-200 et Smol (tableau 22). Sur les 36 comparaisons, 34 (94,4 %) atteignent p < 0,05 (BOUQuET 12/12, Flores-200 et Smol 11/12). Cependant, les différences absolues de score restent faibles: |∆| ≤ 0,006 sur COMET-22, ≤ 0,013 sur SSA-COMET, ≤ 0,37 sur MetricX, et ≤ 0,5 sur chrF++. Avec B = 10 000 et des milliers de paires de phrases, même de petites différences peuvent être statistiquement détectables; les tests indiquent donc principalement la cohérence des différences observées entre les rééchantillons.

La principale constatation est la robustesse plutôt que la dominance uniforme. Les filtres à métrique unique fonctionnent généralement le mieux sur leur évaluateur correspondant, mais peuvent perdre du terrain sur les autres. En revanche, z̄ reste constamment compétitif à travers les métriques, les ensembles de test et les directions de traduction sans un grand déficit sur une seule métrique. Nous choisissons donc z̄ comme un choix robuste dans le cadre d'une évaluation hétérogène plutôt que comme un estimateur uniformément supérieur.

## E.4 Évaluation LLM-as-a-Judge

Les classements au niveau des phrases parmi TranslatePsy-AfriSLM-2B, NLLB-3.3B et TranslateGemma-27B ont été déterminés à l'aide d'un système de points basé sur l'accord des évaluateurs. Pour chaque comparaison par paires, un modèle recevait 2 points pour une victoire unanime (les deux juges préféraient le modèle), 1 point pour une décision partagée (les juges étaient en désaccord) et 0 point pour une défaite. Par conséquent, chaque modèle pourrait gagner jusqu'à 4 points par phrase, ce qui permettrait d'établir des ex aequo potentiels. La figure 13 présente la répartition au niveau de la langue de ces classements LLM-as-a-judge.

p22-01.png

Tableau 23 : Tests de significativité bootstrap appariés (B = 10 000). ∆ = différence de score (le nôtre − référence). Les comparaisons de référence utilisent des modèles de 0,8B. Bleu ∆ = le nôtre est meilleur; rouge = le nôtre est pire (MetricX : plus bas est meilleur, ∆ négatif est bleu).

p23-01.png

Figure 11 : Résultats d'AFRICA-IID BOUQuET. Scores par langue pour 19 langues africaines cibles sur BOUQuET, comparant Qwen3.5-2B et TranslatePsy-AfriSLM-2B selon quatre métriques d'évaluation. Les scores sont calculés en moyenne sur les deux directions de traduction lorsque cela est possible. ∆ = Scores de TranslatePsy-AfriSLM-2B − scores du modèle de référence.

p24-01.png

Figure 12 : Résultats d'AFRICA-OOD pour toutes les métriques d'évaluation. Scores par langue pour les langues africaines exclues, comparant Qwen3.5-2B et TranslatePsy-AfriSLM-2B. Les scores sont moyennés sur les deux directions de traduction et sur les ensembles d'évaluation disponibles parmi Flores-200, BOUQuET et Smol ; la couverture des langues diffère selon l'ensemble d'évaluation comme le montre le Tableau 16. ∆ = Scores de TranslatePsy-AfriSLM-2B − scores du modèle de référence.

p25-01.png

Figure 13 : Résultats de l'évaluation LLM-as-judge. Classements basés sur LLM-as-judge pour les paires anglais vers langues africaines et langues africaines vers anglais, respectivement, montrant le nombre de fois où chaque modèle a été classé #1 (teinte plus foncée), #2 (teinte plus claire), ou #3 (écart jusqu'à la ligne pointillée).

p26-01.png

Figure 14 : Mise à l'échelle des exécutions à mesure que la qualité QE et les budgets d'entraînement augmentent, évaluées sur Flores-200, BOUQuET et Smol (colonnes). Chaque ligne rapporte une métrique différente, chaque point correspond à un modèle entraîné avec une source de données particulière et une configuration de filtrage. Les couleurs distinguent les données filtrées, synthétiques et filtrées+synthétiques, tandis que les formes des marqueurs indiquent la configuration de filtrage. Les seuils de filtrage sont représentés par un remplissage croissant, c'est-à-dire que plus la forme est remplie, plus le seuil est élevé.

p27-01.png

Tableau 24: Résultats SSA-COMET et MetricX sur Flores-200, BOUQuET et Smol.

p28-01.png

Tableau 25 : Résultats de COMET-22, chrF++, et spBLEU sur Flores-200, BOUQuET et Smol.

p28-02.png

Figure 15 : Traduction multi-tours et interlingue et identification de la langue avec TranslatePsy-AfriSLM-4B.
