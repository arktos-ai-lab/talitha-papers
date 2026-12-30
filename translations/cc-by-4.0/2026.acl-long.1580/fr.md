> Machine translation (fr) of "KinyaProp: Fine-Grained Propaganda Annotation in Kinyarwanda" by Manzi Fabrice Niyigaba, Ivory Yang, Soroush Vosoughi, https://aclanthology.org/2026.acl-long.1580/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KinyaProp : Annotation Fine de la Propagande en Kinyarwanda

Manzi Fabrice Niyigaba, Ivory Yang, Soroush Vosoughi

**Affiliations**  
Manzi Fabrice Niyigaba  
Ivory Yang  
Soroush Vosoughi  
Department of Computer Science, Dartmouth College  


## Résumé

La propagande est une approche largement utilisée pour façonner l'opinion publique et diffuser de la désinformation dans les médias. Bien qu'elle ait récemment attiré une attention significative au sein de la communauté TAL, la recherche sur la détection fine de la propagande reste fortement concentrée sur les langues bien dotées. Pour combler cette lacune, nous présentons KinyaProp, le premier ensemble de données de propagande finement granulé de son genre pour le kinyarwanda et, à notre connaissance, la première ressource de ce type créée pour une langue bantoue. En utilisant cet ensemble de données, nous évaluons si les LLM de pointe peuvent fonctionner comme des annoteurs fiables dans un contexte culturellement ancré et à faibles ressources. Nos résultats montrent que les LLMs multilingues actuels n'approximent pas de manière fiable le comportement d'annotation humain. Au lieu de cela, ils se comportent comme des annotateurs prudents dont les performances sont largement limitées aux indices lexicalement explicites, sous-identifiant substantiellement la propagande et présentant des performances extrêmement faibles et instables sur les techniques au niveau du discours. Nos conclusions soulignent une limitation importante des succès récents de l'annotation basée sur les LLMs rapportés pour les langues bien dotées, démontrant que de tels résultats ne se transfèrent pas facilement aux contextes peu dotés, où une annotation évolutive serait la plus précieuse. Nous publions KinyaProp pour soutenir les recherches futures sur la détection de la propagande à grains fins et pour permettre une évaluation plus robuste des modèles multilingues dans les langues sous-représentées.

## 1 Introduction

La propagande influence de plus en plus les médias en ligne, utilisant un contenu émotionnellement chargé ou sélectivement encadré pour façonner l'opinion publique dans les domaines sociaux et politiques (Stanley, 2015; Alam et al., 2022a; Sharma et al., 2022; Da San Martino et al., 2020). Plutôt que de s'appuyer sur un langage ouvertement trompeur, la propagande fonctionne souvent par le biais de la rhétorique et de stratégies de manipulation psychologique qui semblent raisonnables, orientant indirectement les lecteurs vers des interprétations incomplètes, inexactes ou déformées sans qu'ils en aient conscience. Détecter et analyser une telle influence est donc essentiel. Pourtant, l'étude de la propagande fine reste largement confinée à un petit nombre de langues bien dotées, notamment l'anglais, l'arabe et le chinois (Da San Martino et al., 2019; Alam et al., 2022b; Shih et al., 2020).

p01-01.png

Figure 1 : Un exemple d'extrait d'actualités en kinyarwanda qui contient un langage connoté utilisé comme propagande et que GPT-4o ne parvient pas à identifier.

De telles évaluations étroites risquent de traiter implicitement la propagande comme uniforme à travers les langues et les sociétés. Cependant, la propagande n'est pas un phénomène agnostique de la langue. Les stratégies persuasives sont façonnées par les normes culturelles, les conventions rhétoriques et les réalisations de sens spécifiques à la langue. Les études interculturelles montrent que l'explicitation, le cadrage et les marqueurs stylistiques de la persuasion varient substantiellement d'une culture à l'autre et ne se transfèrent pas de manière fiable d'une langue à l'autre (Shen, 2023). Ces propriétés suggèrent que l'évaluation des LLM en tant qu'annotateurs de propagande fine nécessite de les tester dans des contextes où la divergence linguistique et culturelle par rapport à leurs données d'entraînement est la plus grande. La figure 1 illustre un cas de propagande par langage connoté, que tous les annotateurs humains ont correctement identifié, mais que GPT-4o ne détecte aucunement. Les langues peu dotées ne sont donc pas seulement des cibles d'application importantes, mais aussi des tests de résistance pour les affirmations actuelles concernant l'annotation basée sur les LLM.

Nous démontrons la valeur de cette perspective à travers une étude de la propagande fine en kinyarwanda, une langue officielle du Rwanda parlée par plus de 18 millions de personnes en Afrique centrale et orientale. Les travaux informatiques antérieurs sur le kinyarwanda se sont principalement concentrés sur la morphologie, la modélisation linguistique, la traduction automatique et les petits modèles préentraînés (Nzeyimana, 2020; Nzeyimana et Niyongabo Rubungo, 2022; Nzeyimana, 2024), la désinformation et la propagande ne recevant presque aucune attention dans cette langue. À notre connaissance, il s'agit de la première étude à examiner la détection de la propagande basée sur le LLM en kinyarwanda, et du premier jeu de données de propagande à grain fin pour toute langue bantoue, une famille comprenant plus de 500 langues parlées dans une grande partie de l'Afrique subsaharienne.

KinyaProp se compose de 608 articles de presse annotés au niveau du segment avec 18 techniques de propagande à grain fin proposées dans (Da San Martino et al., 2019) et annotés par des locuteurs natifs formés. Nous évaluons la qualité des annotations et construisons un sous-ensemble de référence de haute qualité par un vote majoritaire. En utilisant cet ensemble de données, nous menons une analyse diagnostique pour déterminer si les modèles multilingues de pointe actuels peuvent annoter de manière fiable la propagande à grain fin dans cette langue. Contrairement à un grand nombre d'évaluations antérieures menées dans des langues à ressources élevées, notre étude examine non seulement la performance globale, mais aussi comment le comportement du modèle varie selon les différents types de techniques de propagande. Nos principales contributions sont les suivantes :

Nous introduisons KINYAPROP, le premier jeu de données de propagande à grain fin pour le Kinyarwanda, et à notre connaissance, la première ressource de ce type pour toute langue bantoue.

Nous fournissons une analyse systématique de l'alignement de l'annotation LLM-humaine pour la détection fine de la propagande et montrons que les LLM multilingues actuels n'approchent pas de manière fiable le comportement de l'annotateur humain.

Nous démontrons que les LLM multilingues agissent comme des annotateurs prudents, axés sur le lexique, sous-identifiant considérablement la propagande et échouant sur les techniques de niveau discours, même sous invite ICL, SFT et CoT.

## 2 Travaux connexes

## 2.1 Détection de propagande à grains fins

En TAL, la détection de la propagande a traditionnellement été étudiée au niveau de l'article (Rashkin et al., 2017; Barrón-Cedeño et al., 2019). Des travaux plus récents se sont orientés vers la tâche plus difficile de détection fine, qui identifie des techniques de propagande spécifiques au sein du texte et fournit la supervision nécessaire pour entraîner des modèles robustes pour la détection de la propagande dans le monde réel. (Da San Martino et al., 2019 ; Alam et al., 2022b). Ces ensembles de données de propagande à grains fins ont soutenu un large éventail d’approches de modélisation, y compris l’étiquetage des séquences neuronales, les méthodes infusées de connaissances et les architectures conscientes du discours, formant la base de la plupart des travaux antérieurs sur la détection de la propagande à grains fins (Wang et al., 2020; Vijayaraghavan et Vosoughi, 2022; Lei et Huang, 2023).

## 2.2 LLMs en tant qu'annotateurs

Des études récentes ont examiné si les LLMs peuvent agir en tant qu'annotateurs pour des tâches complexes de TAL, motivées par leur rapidité, leur efficacité en termes de coût, et dans certains cas, leur accord compétitif avec les annotateurs humains (Hasanain et al., 2024a,b; Calderon et al., 2025; Shah et al., 2024; Mohta et al., 2023). Les LLM ont été utilisés à la fois pour remplacer les annoteurs individuels et pour consolider les étiquettes humaines bruitées, et des pipelines d’annotation hybrides ont été proposés pour accroître encore la fiabilité (Sahitaj et coll., 2025; Hasanain et coll., 2024b). Bien que l'utilisation des LLMs en tant qu'annotateurs soit un domaine de recherche actif au sein de la communauté du TAL, les évaluations et les bancs d'essai existants sont largement réalisés dans des langues bien dotées. Cela laisse les contextes véritablement peu dotés largement inexplorés, malgré le fait que ce soient précisément les contextes où l'annotation automatisée serait la plus précieuse, en raison de contraintes sévères en termes de coût, d'accès à des annotateurs qualifiés et d'expertise linguistique. Notre travail comble directement cette lacune en évaluant l'annotation basée sur les LLMs pour la détection fine de la propagande en Kinyarwanda.

## 3 Jeu de données

KinyaProp est constitué de 608 articles de presse échantillonnés à partir du corpus de (Niyongabo et al., 2020), qui agrège du contenu journalistique réel provenant de plusieurs médias rwandais. Les articles couvrent divers domaines thématiques, notamment la politique, la santé, la religion, la culture, le divertissement et l'économie, reflétant le discours journalistique naturel et une large gamme de stratégies persuasives dans l'usage réel.

Les annotations suivent le schéma des 18 techniques de propagande de (Da San Martino et al., 2019). Les instances de propagande sont marquées comme des segments de texte contigus finement granulaires, permettant des instances multiples et chevauchantes dans un seul article.

p03-01.png

Tableau 1 : Répartition des segments de techniques de propagande dans le sous-ensemble de référence du vote majoritaire.

Chaque article a été annoté indépendamment par trois étudiants universitaires qui sont des locuteurs natifs du Kinyarwanda et qui ont une bonne maîtrise de l'anglais. Avant l'annotation complète, nous avons mené une phase d'entraînement et d'étalonnage en plusieurs étapes. Les annotateurs ont d'abord suivi une formation guidée couvrant le schéma complet, suivie de plusieurs séances de pratique sur des articles réservés. Les premiers tours de pratique ont révélé des incohérences entre plusieurs techniques étroitement liées (par exemple, straw man et bandwagon). Nous avons abordé cette question en fournissant des exemples supplémentaires et en prolongeant la période de formation, et nous avons exigé que les annotateurs démontrent une utilisation stable et cohérente des limites de segment et des étiquettes techniques avant de procéder à une annotation complète. L'annotation complète n'a commencé qu'après que tous les annoteurs aient démontré une maîtrise suffisante du schéma, garantissant ainsi que le désaccord dans l'ensemble de données final reflète la subjectivité inhérente à la tâche plutôt qu'un manque de familiarité avec les lignes directrices. L'ensemble du processus d'annotation a été réalisé sur une période d'environ trois mois.

Nous évaluons la fiabilité des annotations en utilisant la métrique d'accord γ (Mathet et al., 2015), qui est conçue pour les tâches basées sur les segments impliquant des annotations qui se chevauchent. Nous obtenons γ<sub>s</sub> = 0,544 lorsque nous considérons uniquement les limites des segments et γ<sub>sl</sub> = 0,548 lorsque nous considérons conjointement les segments et les étiquettes de technique. La correspondance étroite entre ces valeurs indique que le désaccord est principalement dû à la sélection des limites de segment plutôt qu'à la confusion des étiquettes; une fois que les annotateurs identifient un segment, ils sont généralement d'accord sur la technique de propagande sous-jacente. Nos valeurs d'accord sont comparables aux travaux antérieurs sur l'annotation fine de la propagande. (Da San Martino et al., 2019) rapportent un accord pré-consolidation de γ<sub>s</sub> = 0.34 et γ<sub>sl</sub> = 0.31, tandis que des études plus récentes rapportent des valeurs de γ<sub>s</sub> dans la plage de 0.55–0.60 (Hasanain et al., 2024a; Da San Martino et al., 2020).

Pour construire un sous-ensemble de référence de haute précision destiné à l'ajustement fin et au benchmarking, nous agrégeons les annotations par vote majoritaire. Les segments de différents annotateurs sont alignés en regroupant ceux qui se chevauchent sensiblement, en utilisant un seuil d'Intersection-over-Union (IoU) unidimensionnel de 0,5, ce qui nécessite qu'au moins la moitié de la longueur de segment combinée soit partagée. Au sein de chaque cluster, nous conservons au plus un segment par annotateur et n'attribuons une étiquette de référence que lorsqu'au moins deux annotateurs sont d'accord. Le segment de référence final est défini comme l'intervalle minimal couvrant les annotations concordantes.

En appliquant cette procédure, on obtient 1 774 segments de propagande de référence. Au total, 582 des 608 articles sont représentés dans le sous-ensemble de référence à haute précision : 526 articles (86,51 %) contiennent au moins un segment de propagande de référence, tandis que 56 articles ne contiennent aucun segment de référence et sont explicitement étiquetés comme non-propagande au niveau de l'article. Les 26 articles restants contiennent des segments candidats annotés qui n'ont pas atteint un accord majoritaire et sont donc exclus du sous-ensemble de référence. Le tableau 1 rapporte la distribution des segments de techniques de propagande dans le sous-ensemble de référence, qui présente la structure à longue queue caractéristique des phénomènes de persuasion à grains fins. Ce sous-ensemble de référence forme la base des expériences d'ICL et de SFT décrites dans le reste de l'article.

Notre jeu de données KinyaProp, incluant à la fois les annotations brutes et le sous-ensemble de référence à vote majoritaire, est disponible à l'adresse suivante : https://github.com/Manzi-Fabrice/KinyaProp

## 4 Configuration expérimentale

Nous étudions la performance des grands modèles de langage multilingues dans la détection fine de segments de propagande dans une langue peu dotée telle que le Kinyarwanda. Notre objectif est d'évaluer si de tels modèles peuvent approximer des annotateurs humains entraînés dans des conditions d'annotation réalistes. Nous établissons d'abord des références supervisées en utilisant des encodeurs multilingues prétraînés affinés sur notre jeu de données de référence (Section 3), puis nous évaluons les grands modèles de langage multilingues état de l'art en utilisant des configurations d'annotation mimant l'humain et un ensemble de stratégies de prompting ciblées couramment utilisées dans les études antérieures axées sur l'annotation pour analyser le comportement du modèle et tester si une supervision supplémentaire réduit l'écart avec les annotations humaines.

## 4.1 Modèles

LLMs : Dans nos expériences, nous utilisons GPT-4o, GPT-4.1 et Claude Sonnet 4.5 dans des configurations zero-shot, apprentissage en contexte et ajustement fin supervisé (l'ajustement fin supervisé est appliqué uniquement à GPT-4o). Nous sélectionnons ces modèles comme représentants des grands modèles de langage multilingues état de l'art qui ont été largement utilisés dans les travaux récents sur l'annotation et l'extraction d'information basées sur les LLMs.

PLMs: Pour établir des lignes de base supervisées en utilisant des architectures conventionnelles basées sur des encodeurs, nous ajustons XLM-R-large (Conneau et al., 2020) et AfroXLM-R-large (Alabi et al., 2022). XLM-R est un encodeur multilingue standard entraîné via un apprentissage de représentation interlinguistique non supervisé, tandis qu'AfroXLM-R augmente XLM-R avec un pré-entraînement supplémentaire sur des données de langues africaines. L'inclusion des deux modèles nous permet de comparer les représentations multilingues générales avec une variante axée sur l'Afrique qui a précédemment montré une performance améliorée sur les langues africaines, y compris le Kinyarwanda.

## 4.2 Mise au point supervisée

Tous les modèles supervisés sont entraînés sur le sous-ensemble de référence à vote majoritaire du Tableau 1 en utilisant une répartition de 70 %/15 %/15 % pour l'entraînement/la validation/le test. Les techniques extrêmement rares sont restreintes à la partition d'entraînement pour éviter une évaluation instable.

Pour GPT-4o, nous réalisons un ajustement fin supervisé en utilisant une formulation de suivi d'instructions. Chaque exemple d'entraînement se compose d'une paire (article, technique), la cible étant définie comme la liste des segments de référence exprimant cette technique ; lorsqu'une technique est absente, la cible est une liste vide. Cela donne 2 035 exemples d'entraînement, 428 exemples de validation et 434 exemples de test. Le réglage fin est effectué pour une époque avec une taille de lot de 16 et un multiplicateur de taux d'apprentissage de 0,5. Les prédictions suivent le même format utilisé dans les expériences de zéro-shot.

Pour les références à base de codeurs, nous réglons finement XLM-R-large et AfroXLM-R-large en tant que modèles d'étiquetage de séquences au niveau des jetons en utilisant des balises BIO dérivées de segments de référence. Les modèles sont entraînés pendant quatre époques avec un taux d'apprentissage de 1 × 10<sup>−5</sup> et une taille de lot par appareil de 8. Tous les modèles sont évalués sur l'ensemble de test réservé à l'aide des mêmes métriques au niveau des segments décrites dans la section 5.

## 4.3 Instructions

Notre format de prompt suit de près les travaux antérieurs sur l'annotation basée sur les LLM, tant dans la structure que dans le format de sortie (Hasanain et al., 2024a). Comme base de référence principale, nous utilisons l’annotation multi-label zero-shot, qui reflète le plus directement la tâche d’annotation humaine en exigeant des modèles d’identifier toutes les techniques de propagande présentes dans un article à partir du schéma complet. Nous observons que les modèles prédisent parfois le texte de segment correct mais attribuent des décalages de caractères légèrement incorrects ; en suivant les travaux antérieurs (Hasanain et al., 2024a), nous appliquons une étape de post-traitement légère qui aligne les segments prédits sur leur première correspondance exacte de chaîne dans l'article afin de réduire le bruit de décalage sans modifier le contenu ou les étiquettes des segments.

Pour l'apprentissage en contexte, nous adoptons une formulation à étiquette unique dans laquelle le modèle est conditionné sur une technique de propagande à la fois. Bien que moins fréquente dans les travaux antérieurs, cette conception permet une analyse contrôlée du comportement spécifique à la technique et réduit la concurrence des étiquettes dans des paramètres très déséquilibrés et à faibles ressources où les techniques rares sont souvent manquées dans les invites multi-étiquettes.

## 4.4 Configuration des invites

Nous évaluons les modèles sous trois configurations de prompting qui reflètent les pratiques d'annotation courantes dans les travaux antérieurs. Dans tous les contextes, les modèles sont chargés d'identifier les techniques de propagande et leurs segments correspondants au niveau du caractère dans les articles de presse kinyarwanda.

## Annotation multi-étiquettes zero-shot

Les modèles sont invités à identifier toutes les techniques de propagande présentes dans un article à partir de l'ensemble complet des 18 techniques et à retourner les plages de texte correspondantes. Ce paramétrage reflète le plus directement la tâche d'annotation humaine et sert de référence principale pour analyser l'alignement entre les annotations des LLM et celles des humains.

## Annotation Zero-shot Multi-label avec CoT

Nous évaluons également une variante zero-shot dans laquelle les modèles sont encouragés à raisonner étape par étape sur la présence de chaque technique avant de produire des prédictions au niveau du segment. Le raisonnement généré est écarté, et seuls les segments et décalages prédits sont évalués.

## Apprentissage en contexte annotation monoétiquette

Pour l'apprentissage en contexte, les modèles sont incités à annoter une technique de propagande à la fois, avec zéro à trois exemples étiquetés fournis dans l'invite. Les exemples sont échantillonnés à l'aide d'une graine aléatoire fixe, avec des instances d'exemples et d'évaluation tirées de sous-ensembles disjoints. Pour les techniques extrêmement rares où une telle division n'est pas possible, les résultats sont traités comme non robustes. Cette formulation à étiquette unique permet une analyse contrôlée du comportement spécifique à la technique et atténue la compétition d'étiquettes sous la distribution d'étiquettes très déséquilibrée caractéristique des contextes peu dotés. Le tableau 2 résume les configurations d'invite utilisées dans toutes les expériences.

p05-01.png

Tableau 2 : Configurations d'invite évaluées dans les expériences

p05-02.png

Tableau 3 : Performance de détection de propagande multi-étiquettes au niveau des segments en zero-shot.

## 5 Évaluation

Nous évaluons la performance du modèle en utilisant deux approches complémentaires : les métriques standard au niveau du système et l'analyse de l'alignement au niveau de l'annotateur.

## 5.1 Évaluation du système standard

Dans toutes les expériences, nous calculons la précision au niveau des segments, le rappel et les scores F1 avec des moyennes macro et micro. Nous utilisons une métrique F1 modifiée au niveau des segments qui tient compte du chevauchement partiel entre les segments prédits et les annotations de référence, reflétant la nature graduée de l'appariement des segments dans l'annotation de propagande à grain fin plutôt que d'exiger un accord exact sur les limites (Da San Martino et al., 2019). Cette métrique est standard dans les travaux précédents sur la détection fine de la propagande.

## 5.2 Évaluation au niveau des annotateurs

Pour les expériences multi-étiquettes zero-shot, qui ressemblent le plus à la configuration d'annotation humaine, nous évaluons en outre l'alignement entre les annotations des LLM et celles des humains en utilisant la probabilité d'avantage (AP). AP mesure la probabilité qu'un LLM égale ou dépasse la performance d'un annotateur humain, estimée en faisant la moyenne de tous les articles annotés par cet annotateur (Calderon et al., 2025). Cette métrique nous permet d'évaluer si les LLM peuvent fonctionner comme des substituts fiables aux annotateurs humains dans des conditions d'annotation réalistes.

p05-03.png

Tableau 4 : Performance de l'ajustement fin supervisé sur l'ensemble de test de référence.

p05-04.png

Tableau 5 : Meilleur score F1 obtenu par technique de propagande, tous modèles et paramètres d'apprentissage en contexte confondus.

## 6 Résultats et discussion

## 6.1 Performance de détection de propagande au niveau des segments en zero-shot

Nous évaluons d'abord les performances du modèle sous le paramètre d'annotation multi-label zero-shot décrit dans la section 4.4. Le tableau 3 indique la précision au niveau des segments, le rappel et les scores F1 avec une moyenne micro et macro.

Comme le montre le Tableau 3, tous les modèles évalués présentent une efficacité extrêmement limitée en annotation multi-étiquettes zero-shot. Les scores F1 micro restent en dessous de 0,07 à travers les modèles, tandis que les scores F1 macro approchent de zéro, indiquant un échec quasi total à identifier les techniques de propagande peu fréquentes. Parmi les modèles évalués, Claude Sonnet 4.5 obtient les scores les plus élevés, mais la performance globale reste faible (micro F1 = 0,06, macro F1 = 0,022). À travers les modèles, le rappel est systématiquement beaucoup plus faible que la précision, indiquant une tendance systématique vers une prédiction conservatrice : les modèles ne récupèrent qu'une petite fraction des segments de propagande de référence tout en rarement sur-prédisant. Cette asymétrie se maintient sous la moyenne micro et macro et reflète une sous-identification généralisée plutôt que du bruit de frontière ou une confusion d'étiquettes. Un rappel macro proche de zéro montre en outre que les techniques de propagande rares, à longue traîne, sont presque entièrement manquées dans le cadre zero-shot.

## 6.2 Analyse des performances sous ajustement fin

Nous examinons ensuite si l'ajustement fin supervisé atténue les modes de défaillance observés sous annotation zero-shot. Le tableau 4 présente les résultats de l'ajustement fin supervisé sur l'ensemble de test de référence. La supervision améliore la performance globale pour tous les modèles, mais l'ampleur et la distribution de ces gains varient considérablement entre les familles de modèles et les techniques de propagande.

GPT-4o obtient le score macro F1 le plus élevé, reflétant une sensibilité améliorée aux techniques peu fréquentes sous supervision. En revanche, AfroXLM R large et XLM R large obtiennent des scores micro F1 plus élevés, indiquant de meilleures performances sur les techniques fréquentes et l'identification de segments à l'échelle du corpus. Ce schéma est cohérent avec la taille limitée des données d'entraînement de référence et la distribution des étiquettes à longue queue. Parmi les modèles, les gains de la supervision sont principalement dus à une augmentation du rappel. Cela implique que l'ajustement fin permet aux modèles de récupérer une plus grande fraction de segments de propagande dans l'ensemble.

Cependant, une analyse par technique révèle que ces améliorations sont très inégales. Le réglage fin donne des performances modérées à fortes pour un petit sous-ensemble de techniques relativement fréquentes ou lexicalement saillantes, notamment pour GPT-4o, qui atteint des scores F1 de 0,314 sur appel à l'autorité, 0,224 sur appel à la peur ou aux préjugés, et 0,731 sur le doute. En revanche, de nombreuses techniques, y compris Bandwagon, Black and White Fallacy, Red Herring, Slogans et Obfuscation Vagueness Confusion, restent entièrement manquées malgré la supervision. Les techniques qui s’appuient sur la structure du discours ou l’argumentation implicite continuent de ne présenter aucun rappel après un réglage fin, indiquant que la supervision n’améliore la couverture que pour un sous-ensemble étroit du schéma d’annotation plutôt que de relever les défis de raisonnement de base de la détection de la propagande à grains fins.

Nous évaluons ensuite si l'apprentissage en contexte modifie ce schéma d'échec. Dans la configuration d'apprentissage en contexte à étiquette unique, les performances globales s'améliorent considérablement par rapport à la sollicitation zero-shot. Dans la meilleure configuration, les modèles atteignent une macro F1 égale à 0,298 et une micro F1 égale à 0,272, dépassant à la fois les références zero-shot et supervisées.

Sous ce paramétrage, les modèles GPT surpassent systématiquement Claude Sonnet 4.5, malgré les performances supérieures de Claude en configuration zero-shot multi étiquettes.

Les gains sous apprentissage en contexte restent hautement dépendants de la technique. Comme le montre le Tableau 5, les techniques avec des indices explicites lexical ou de niveau de surface, telles que Slogans et Flag Waving, bénéficient le plus de l'inclusion d'exemples et atteignent les scores F1 les plus élevés dans tous les paramètres. En revanche, les techniques qui dépendent du contexte au niveau du discours ou du raisonnement implicite montrent peu ou pas d'amélioration même lorsqu'elles sont fournies avec jusqu'à trois exemples étiquetés dans le contexte. Les techniques telles que Whataboutism et Black and White Fallacy ne sont jamais détectées dans aucune configuration few-shot. D'autres techniques, y compris Red Herring, présentent des gains isolés dans une seule configuration mais s'effondrent à un rendement nul dans toutes les autres configurations few-shot, indiquant un comportement instable et non généralisable.

Ces résultats démontrent une tendance constante entre les régimes de supervision et d'invite. Les grands modèles de langage multilingues s'appuient principalement sur des indices de surface lexicales pour identifier la propagande. Bien que l'ajustement fin supervisé et l'apprentissage en contexte améliorent les performances pour les techniques présentant des marqueurs lexicaux explicites, aucun des deux ne permet une détection fiable des techniques nécessitant une interprétation au niveau du discours ou un raisonnement argumentatif. Même avec de multiples exemples dans le contexte, les modèles échouent à généraliser aux techniques de propagande basées sur le raisonnement. Ces résultats indiquent que les grands modèles de langage multilingues actuels fonctionnent efficacement comme des annotateurs de propagande lexicaux, mais ne reproduisent pas le comportement d'annotation humain pour la persuasion au niveau du discours dans des contextes à faibles ressources.

## 6.3 Concordance entre LLM et annotations humaines

Les analyses précédentes quantifient les performances des modèles à l'aide de mesures standard au niveau du système et révèlent des limitations substantielles des LLM multilingues, en particulier pour les techniques de propagande au niveau du discours. Cependant, une performance absolue faible à elle seule ne résout pas pleinement une question plus pertinente sur le plan pratique : savoir si les LLMs pourraient néanmoins fonctionner comme des substituts viables aux annotateurs humains entraînés dans des conditions d'annotation réalistes. L'annotation de propagande à grain fin est intrinsèquement subjective, et les annoteurs humains individuels présentent une variabilité non triviale. Un modèle n'a pas besoin de correspondre parfaitement à un étalon-or pour être utile; plutôt, il doit se situer dans la gamme des désaccords observés parmi les annotateurs humains.

p07-01.png

Figure 2: Probabilité d'avantage pour les annotateurs humains et les LLM

Pour évaluer directement ce critère, nous évaluons l'alignement entre les LLM et les annotateurs humains individuels en utilisant la probabilité d'avantage (AP), en suivant la méthodologie décrite à la section 5. AP estime la probabilité qu'un modèle égale ou dépasse la performance d'un annotateur humain donné au niveau de l'article, fournissant une mesure centrée sur l'humain de la substituabilité de l'annotateur plutôt que l'exactitude du système seule. Nous menons cette analyse sous le réglage multi-label zero-shot, qui reflète le plus étroitement les conditions d'annotation humaines originales.

La figure 2 rapporte les scores AP pour chaque annotateur humain et chaque LLM évalué. Les annotateurs humains présentent une variabilité substantielle, avec des valeurs AP allant de 0,388 à 0,794, reflétant la subjectivité inhérente de la sélection de segment et de l'identification de la technique dans l'annotation de propagande à grain fin.

En revanche, tous les LLMs évalués obtiennent des scores AP nettement inférieurs, allant de 0,150 à 0,164, avec une variation minimale entre les architectures. Dans tous les cas, les scores AP du modèle tombent en dessous de ceux de l'annotateur humain le moins aligné. Dans des conditions d'annotation identiques, les prédictions des LLMs divergent davantage des annotations humaines individuelles que les annotateurs humains ne divergent les uns des autres. Cet écart place les LLMs multilingues actuels en dehors de l'enveloppe de variabilité des annotateurs humains requise pour une substituabilité pratique.

Nous évaluons en outre si l'invite de chaîne de pensée améliore l'alignement au niveau de l'annotateur. Comme le montre la Figure 2, la chaîne de pensée ne donne lieu qu'à des augmentations marginales de l'AP pour GPT-4o et Claude Sonnet 4.5 et à aucune amélioration pour GPT-4.1. Dans tous les cas, ces changements sont insuffisants pour modifier l'ordre relatif entre les modèles et les annotateurs humains. Même lorsqu'ils sont encouragés à raisonner explicitement, les modèles n'approchent pas le niveau d'accord présenté par un annotateur humain formé.

Ces résultats fournissent des preuves solides que les LLM multilingues actuels ne répondent pas aux exigences nécessaires pour remplacer les annotateurs humains dans la détection fine de la propagande en Kinyarwanda dans les conditions évaluées. Leurs prédictions tombent constamment en dehors de la plage de désaccord humain, ce qui indique que les succès récents de l'annotation basée sur LLM rapportés dans les langues à ressources élevées ne se transfèrent pas facilement dans des contextes à faibles ressources et culturellement ancrés.

## 6.4 Analyse qualitative des erreurs

Nous réalisons une analyse qualitative des erreurs axée sur le Langage Chargé, l'une des techniques de propagande les plus fréquentes dans le discours d'actualité et également dans KINYAPROP. Malgré sa prévalence, tous les modèles évalués présentent des performances systématiquement faibles dans cette catégorie.

À travers les modèles, nous observons un désaccord systématique dans la granularité de la sélection de segments. Les LLM prédisent principalement des segments de token unique ou très courts, tandis que les annotateurs humains sélectionnent généralement des segments au niveau des phrases ou des clauses qui expriment une intention évaluative ou persuasive de manière compositionnelle, capturant le cadrage contextuel plus large qui détermine si le langage fonctionne de manière propagandiste.

Une inspection des prédictions faussement positives montre que les modèles signalent souvent des termes lexicalement saillants mais pragmatiquement neutres. Le tableau 6 présente les groupes de racines faussement positives les plus fréquents dans les trois modèles. Des expressions telles que igitsinagore ("woman"), agahinda ("sorrow"), et bababajwe ("saddened") sont courantes et socialement non marquées dans l'usage quotidien du Kinyarwanda, pourtant les trois modèles les signalent à plusieurs reprises. Ce qui est encore plus frappant, c'est que les trois modèles produisent plus de 40 faux positifs impliquant des formes fléchies de kwica ("tuer"), aucun n'étant annoté comme propagande par aucun annotateur humain, représentant respectivement 64, 54 et 44 faux positifs pour GPT-4o, GPT-4.1 et Claude. Pour les six groupes de racines les plus fréquents seulement, les modèles accumulent 139, 107 et 90 faux positifs au total. Les annotateurs humains excluent systématiquement de tels segments, s'appuyant sur une intention pragmatique plutôt que sur l'intensité lexicale de surface.

p08-01.png

Tableau 6 : Groupes de racines à faux positifs les plus fréquents pour Loaded Language.

Ces erreurs confirment que les LLMs multilingues traitent le Loaded Language principalement comme un phénomène lexical de surface. Ce comportement est probablement exacerbé par la richesse morphologique et l'usage idiomatique du kinyarwanda (Section D), qui nécessitent une compréhension pragmatique et culturelle pour être interprétés correctement, démontrant une limitation fondamentale des approches de détection de propagande basées sur l'appariement lexical plutôt que sur l'interprétation au niveau du discours.

## 7 Conclusion et travaux futurs

Cet article introduit KinyaProp, le premier jeu de données de détection fine de la propagande pour le Kinyarwanda, et l'utilise pour évaluer si les grands modèles de langage multilingues de l'état de l'art peuvent remplacer des annotateurs humains entraînés dans un contexte peu doté. À travers des conditions zero-shot, en contexte et supervisées, nous trouvons des preuves cohérentes que les LLM multilingues actuels fonctionnent comme des annotateurs prudents et axés sur le lexique. Bien que les modèles puissent identifier un sous-ensemble de techniques de propagande explicitement lexicales, ils échouent systématiquement à détecter les techniques de niveau discursif et basées sur le raisonnement qui nécessitent une interprétation contextuelle et argumentative. Ces limitations persistent même avec un ajustement fin supervisé et des invites soigneusement conçues, indiquant une contrainte structurelle plutôt qu'une exposition insuffisante ou la conception des invites.

Ces résultats établissent une limite importante aux récentes affirmations selon lesquelles les LLMs peuvent remplacer de manière fiable les annotateurs humains pour les tâches subjectives de TAL. Les preuves dérivées principalement des langues bien dotées ne se transfèrent pas facilement aux contextes peu dotés et culturellement ancrés, qui servent plutôt de tests de stress diagnostiques révélant des limitations masquées dans les évaluations centrées sur l'anglais. Dans le même temps, nos résultats suggèrent un rôle de principe pour les LLM dans les pipelines d'annotation hybrides, où les modèles aident avec des techniques lexicalement saillantes tandis que les annotateurs humains traitent des jugements dépendants du discours. En publiant KinyaProp comme une ressource publique, nous visons à soutenir une évaluation plus réaliste des modèles multilingues et à clarifier les capacités et les limitations des approches d'annotation basées sur les LLMs dans les contextes peu dotés.

## 8 Limites

Nous reconnaissons que KinyaProp présente plusieurs limitations, que nous résumons ci-dessous.

Couverture linguistique. KinyaProp est limité à une seule langue, le kinyarwanda, et bien qu’il soit, à notre connaissance, le premier ensemble de données de propagande à grain fin pour toute langue bantoue, il ne capture pas toute la diversité des stratégies persuasives utilisées dans les langues bantoues ou autres langues à faibles ressources.

Taille du jeu de données et déséquilibre des étiquettes. Bien que KinyaProp ait nécessité un effort d'annotation important, sa taille globale reste modeste par rapport aux ensembles de données dans les langues à ressources élevées. La répartition des techniques de propagande est fortement déséquilibrée, plusieurs étiquettes apparaissant très rarement.

Subjectivité de l'annotation des données. L'annotation fine des propagandes implique un jugement interprétatif et est intrinsèquement subjective. Bien que nous ayons atténué ce problème grâce à un entraînement multi-étapes des annotateurs, une calibration et une analyse de l'accord, un certain degré de bruit d'annotation est inévitable. La nature peu dotée en ressources de la langue et la disponibilité limitée d'annotateurs experts ont encore limité le processus d'annotation, et certaines annotations peuvent rester imparfaites.

## 9 Éthique et impact plus large

Le jeu de données KinyaProp contient du contenu d'actualité non censuré du monde réel, y compris des matériaux potentiellement sensibles tels que le discours de haine, la violence et le contenu sexuel. Bien que le jeu de données soit destiné à soutenir la recherche sur la détection fine de la propagande, nous reconnaissons le potentiel de mauvais usage, tel que le développement de techniques adverses qui évitent la détection ou l'entraînement de modèles qui génèrent du contenu propagandiste. Nous encourageons une utilisation responsable et une considération attentive des dommages potentiels en aval.

## Remerciements

Nous remercions la plateforme Label Studio pour avoir fourni un accès gratuit à leurs outils d'annotation grâce au Programme Académique. Nous sommes également reconnaissants aux annoteurs pour leur temps et leurs efforts dans la création de cet ensemble de données. Ce travail a été partiellement soutenu par une bourse de recherche étudiante du Leslie Center for the Humanities, la bourse James O. Freedman Presidential Scholarship, et la subvention CompX Faculty Grant de l'Institut Neukom pour les sciences computationnelles à Dartmouth College.

## Références

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Firoj Alam, Stefano Cresci, Tanmoy Chakraborty, Fabrizio Silvestri, Dimiter Dimitrov, Giovanni Da San Martino, Shaden Shaar, Hamed Firooz, and Preslav Nakov. 2022a. A survey on multimodal disinformation detection. In Proceedings of the 29th International Conference on Computational Linguistics, pages 6625–6643, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Firoj Alam, Hamdy Mubarak, Wajdi Zaghouani, Giovanni Da San Martino, and Preslav Nakov. 2022b. Overview of the WANLP 2022 shared task on propaganda detection in Arabic. In Proceedings of the Seventh Arabic Natural Language Processing Workshop (WANLP), pages 108–118, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Alberto Barrón-Cedeño, Israa Jaradat, Giovanni Martino, and Preslav Nakov. 2019. Proppy: Organizing the news based on their propagandistic content. Information Processing Management, 56.

Nitay Calderon, Roi Reichart, and Rotem Dror. 2025. The alternative annotator test for LLM-as-a-judge: How to statistically justify replacing human annotators with LLMs. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16051–16081, Vienna, Austria. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 8440–8451, Online. Association for Computational Linguistics.

Giovanni Da San Martino, Alberto Barrón-Cedeño, Henning Wachsmuth, Rostislav Petrov, and Preslav Nakov. 2020. SemEval-2020 task 11: Detection of propaganda techniques in news articles. In Proceedings of the Fourteenth Workshop on Semantic Evaluation, pages 1377–1414, Barcelona (online). International Committee for Computational Linguistics.

Giovanni Da San Martino, Seunghak Yu, Alberto Barrón-Cedeño, Rostislav Petrov, and Preslav Nakov. 2019. Fine-grained analysis of propaganda in news articles. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 5636–5646, Hong Kong, China. Association for Computational Linguistics.

Maram Hasanain, Fatema Ahmad, and Firoj Alam. 2024a. Can GPT-4 identify propaganda? annotation and detection of propaganda spans in news articles. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 2724–2744, Torino, Italia. ELRA and ICCL.

Maram Hasanain, Fatema Ahmad, and Firoj Alam. 2024b. Large language models for propaganda span annotation. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 14522–14532, Miami, Florida, USA. Association for Computational Linguistics.

Yuanyuan Lei and Ruihong Huang. 2023. Discourse structures guided fine-grained propaganda identification. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 331–342, Singapore. Association for Computational Linguistics.

Yann Mathet, Antoine Widlöcher, and Jean-Philippe Métivier. 2015. The unified and holistic method gamma (γ) for inter-annotator agreement measure and alignment. Computational Linguistics, 41(3):437–479.

Jay Mohta, Kenan Ak, Yan Xu, and Mingwei Shen. 2023. Are large language models good annotators? In Proceedings on "I Can't Believe It's Not Better: Failure Modes in the Age of Foundation Models" at NeurIPS 2023 Workshops, volume 239 of Proceedings of Machine Learning Research, pages 38–48. PMLR.

Rubungo Andre Niyongabo, Qu Hong, Julia Kreutzer, and Li Huang. 2020. KINNEWS and KIRNEWS: Benchmarking cross-lingual text classification for Kinyarwanda and Kirundi. In Proceedings of the 28th International Conference on Computational Linguistics, pages 5507–5521, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Antoine Nzeyimana. 2020. Morphological disambiguation from stemming data. In Proceedings of the 28th International Conference on Computational Linguistics, pages 4649–4660, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Antoine Nzeyimana. 2024. Low-resource neural machine translation with morphological modeling. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 182–195, Mexico City, Mexico. Association for Computational Linguistics.

Antoine Nzeyimana and Andre Niyongabo Rubungo. 2022. KinyaBERT: a morphology-aware Kinyarwanda language model. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5347–5363, Dublin, Ireland. Association for Computational Linguistics.

Hannah Rashkin, Eunsol Choi, Jin Yea Jang, Svitlana Volkova, and Yejin Choi. 2017. Truth of varying shades: Analyzing language in fake news and political fact-checking. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2931–2937, Copenhagen, Denmark. Association for Computational Linguistics.

Ariana Sahitaj, Premtim Sahitaj, Veronika Solopova, Jiaao Li, Sebastian Möller, and Vera Schmitt. 2025. Hybrid annotation for propaganda detection: Integrating LLM pre-annotations with human intelligence. In Proceedings of the Fourth Workshop on NLP for Positive Impact (NLP4PI), pages 215–228, Vienna, Austria. Association for Computational Linguistics.

Uzair Shah, Md. Rafiul Biswas, Marco Agus, Mowafa Househ, and Wajdi Zaghouani. 2024. MemeMind at ArAIEval shared task: Generative augmentation and feature fusion for multimodal propaganda detection in Arabic memes through advanced language and vision models. In Proceedings of the Second Arabic Natural Language Processing Conference, pages 467–472, Bangkok, Thailand. Association for Computational Linguistics.

Shivam Sharma, Firoj Alam, Md. Shad Akhtar, Dimitar Dimitrov, Giovanni Da San Martino, Hamed Firooz, Alon Halevy, Fabrizio Silvestri, Preslav Nakov, and Tanmoy Chakraborty. 2022. Detecting and understanding harmful memes: A survey. In Proceedings of the Thirty-First International Joint Conference on Artificial Intelligence, pages 5597–5606, Vienna, Austria. International Joint Conferences on Artificial Intelligence Organization.

Lin Shen. 2023. Culture and explicitness of persuasion: Linguistic evidence from a 51-year corpus-based cross-cultural comparison of the united nations general debate speeches across 55 countries (1970-2020). Cross-Cultural Research, 57(2-3):166–192.

Meng-Hsien Shih, Ren-feng Duann, and Siaw-Fong Chung. 2020. The analysis and annotation of propaganda techniques in Chinese news texts. In Proceedings of the 32nd Conference on Computational Linguistics and Speech Processing (ROCLING 2020), pages 331–345, Taipei, Taiwan. The Association for Computational Linguistics and Chinese Language Processing (ACLCLP).

Jason Stanley. 2015. How Propaganda Works. Princeton University Press.

Prashanth Vijayaraghavan and Soroush Vosoughi. 2022. TWEETSPIN: Fine-grained propaganda detection in social media using multi-view representations. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3433–3448, Seattle, United States. Association for Computational Linguistics.

Ruize Wang, Duyu Tang, Nan Duan, Wanjun Zhong, Zhongyu Wei, Xuanjing Huang, Daxin Jiang, and Ming Zhou. 2020. Leveraging declarative knowledge in text and first-order logic for fine-grained propaganda detection. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 3895–3903, Online. Association for Computational Linguistics.

p11-01.png

Tableau 7 : Différentes invites utilisées pour demander aux modèles d'annoter les articles selon les techniques de propagande et les segments.

## A Modèles d'invites

Nous construisons nos invites basées sur des stratégies qui ont été efficaces dans les travaux précédents sur la détection de la propagande basée sur les LLM avec quelques modifications. Parce que l'annotation fine de la propagande est une tâche difficile, nous expérimentons avec plusieurs variantes d'invites et sélectionnons celles qui fonctionnent le mieux dans nos expériences. Le tableau 9 répertorie les modèles d'invite utilisés pour chaque tâche. nous utilisons des invites similaires sur tous les modèles.

## B Métriques d'évaluation

## B.1 Macro-F1 et Micro-F1 (chevauchement souple basé sur les segments)

Le score F1 est défini comme la moyenne harmonique de la précision et du rappel. Pour la classification au niveau des segments, les chevauchements partiels entre les segments prédits et les segments de référence sont récompensés.

Soit S l'ensemble des segments prédits et T l'ensemble des segments de référence dans le corpus. Chaque segment x ∈ S ∪ T est associé à une étiquette l(x).

Pour un segment prédit s et un segment de référence t, le crédit de chevauchement est défini comme suit :

p11-02.png

En utilisant cette définition, la précision et le rappel sont calculés comme suit:

p11-03.png

p11-04.png

Le score Micro-F1 est défini comme :

p11-05.png

Pour chaque classe c, la précision P<sub>c</sub> et le rappel R<sub>c</sub> spécifiques à la classe sont calculés en utilisant les mêmes équations. Le score Macro-F1 est alors donné par :

p12-01.png

où N est le nombre de classes avec au moins un segment de référence.

## B.2 Probabilité d'avantage (AP)

La probabilité d'avantage (AP) mesure la probabilité qu'un modèle fonctionne au moins aussi bien qu'un annotateur humain donné au niveau de l'article.

Soit x<sub>i</sub> un article et soit S(a, x<sub>i</sub>, j) un score d'alignement entre l'annotateur a et une annotation de référence pour x<sub>i</sub>, où la référence est construite en excluant l'annotateur humain h<sub>j</sub>. Pour chaque article, nous définissons l’indicateur :

p12-02.png

où f désigne le modèle sous évaluation et 1(·) est la fonction indicatrice. La probabilité d'avantage du modèle f sur l'annotateur h<sub>j</sub> est estimée comme suit :

p12-03.png

où I<sub>j</sub> est l'ensemble des articles annotés par h<sub>j</sub>.

## C Résultats expérimentaux détaillés

## C.1 Apprentissage en contexte

Nous évaluons les performances en utilisant le prompt few-shot sous une formulation à étiquette unique, en suivant le modèle de prompt présenté dans le Tableau 9. Les prédictions du modèle sont évaluées à l'aide de la métrique F1 modifiée décrite dans la Section B.1. Les tableaux 8, 9 et 10 montrent les performances des modèles Claude-Sonnet-4.5, GPT-4o et GPT-4.1.

p12-04.png

Tableau 8 : F1 par technique à travers les réglages few-shot pour Claude-Sonnet-4.5.

p12-05.png

Tableau 9 : F1 par technique selon les réglages few-shot pour GPT-4o.

p13-01.png

Tableau 10 : F1 par technique selon les réglages few-shot pour GPT-4.1.

## C.2 Ajustement fin supervisé

Nous peaufinons le GPT-4o en utilisant une configuration d’apprentissage supervisée, avec les données divisées en 70% d’entraînement, 15% de validation et 15% de tests. Le tableau 11 rend compte de la performance du modèle ajusté finement sur l'ensemble de test réservé.

p13-02.png

Tableau 11 : Précision, rappel et F1 par technique pour l'ajustement fin supervisé de GPT-4o.

## C.3 Alignement des annotations entre LLM et humain

Pour l'analyse de l'alignement entre les annotations humaines et les LLM, nous utilisons une configuration de prompt multi-étiquettes basée sur les modèles du Tableau 9. Le Tableau 12 rapporte les scores F1 par technique pour les modèles évalués. Nous examinons également le prompting par chaîne de pensée, avec les résultats présentés dans le Tableau 13.

p13-03.png

Tableau 12 : Scores F1 par technique sous un paramétrage multi-étiquettes, comparant GPT-4o, GPT-4.1 et Claude-Sonnet-4.5.

p13-04.png

Tableau 13 : Scores F1 par technique sous une configuration multi-étiquettes CoT, comparant GPT-4o, GPT-4.1 et Claude-Sonnet-4.5.

## D Contexte linguistique et culturel

p14-01.png

Figure 3: Répartition des langues bantoues au sein de la famille Niger-Congo. Source: https://commons.wikimedia.org/wiki/File:Map_of_the_Bantu_languages.svg.

Le kinyarwanda est une langue bantoue importante parlée principalement au Rwanda et dans certaines parties de l'Afrique centrale et orientale. Il appartient à la famille de langues Niger–Congo et est utilisé dans les domaines formels et informels, y compris les médias d'information. Le kinyarwanda est hautement agglutinant, avec une morphologie verbale riche et un système de classes nominales étendu. Les informations grammaticales, sémantiques et pragmatiques sont souvent codées au sein de mots uniques, résultant en une structure de phrase dense et compositionnelle. Par exemple, yarayimumpereye (« il le lui a donné de ma part ») exprime le temps, l'aspect, le sujet, l'objet et les relations bénéfactives au sein d'une seule forme verbale.

Au-delà de la structure grammaticale, le kinyarwanda quotidien utilise fréquemment des expressions idiomatiques et culturellement conventionnelles dont les sens littéraux peuvent sembler inhabituellement intenses ou évaluatifs aux locuteurs non natifs sans ancrage culturel. Par exemple, gukura ubwatsi (littéralement, "enlever l'herbe") est conventionnellement utilisé pour exprimer la gratitude, en particulier en référence à la réception du bétail. Des conventions similaires s'étendent aux pratiques de dénomination personnelle, telles que Bumanzi bwa se (« la chasteté de son père ») ou Imenagitero (« celui qui mène et gagne la bataille »).

## E Transcription de l'entrevue

Ci-dessous se trouve la transcription d'une interview avec un annotateur KinyaProp. L'interviewé a été anonymisé et a consenti à la publication de cette transcription complète.

## Quels sont vos antécédents en kinyarwanda et votre lien avec celui-ci?

Le kinyarwanda est ma langue maternelle et la langue que je parle depuis ma naissance. Tout le monde dans ma famille et dans mon quartier parlait kinyarwanda. Tous les aspects de mon enfance, y compris les histoires, les chansons, les énigmes et les traditions orales, étaient en kinyarwanda. Au lycée, j'ai étudié le kinyarwanda de manière formelle, y compris la grammaire et la morphologie avancées, puisqu'il s'agit d'une matière obligatoire au Rwanda.

## Que pensez-vous que l’IA peut faire pour la revitalisation du Kinyarwanda, et quel pourrait être son impact ?

Je pense que l'IA peut vraiment aider à revitaliser le kinyarwanda dans une large mesure. Le kinyarwanda est une langue très riche avec une morphologie complexe et des structures expressives que même nous, locuteurs natifs, prenons souvent pour acquises. Par exemple, il a de nombreuses classes nominales et des formations de temps complexes. Ce sont des aspects que les systèmes d'IA peuvent bien gérer avec suffisamment de données d'entraînement. Je me souviens aussi avoir appris au lycée que certains aspects linguistiques du kinyarwanda, comme les expressions idiomatiques et les noms, ont été perdus au fil du temps. Aujourd'hui, la langue est de plus en plus influencée par les emprunts et le mélange des langues, et je pense que l'IA pourrait aider à préserver et à documenter le kinyarwanda en tant que langue et en tant que culture.

## Quelles sont vos pensées sur la désinformation dans les médias Kinyarwanda?

Avant de travailler sur ce projet, je ne savais pas que la désinformation dans les médias était un problème sérieux, et je pense que beaucoup de personnes au Rwanda n'en sont pas non plus conscientes. J'ai été surpris de voir combien d'articles que les gens lisent chaque jour contiennent des éléments de propagande, qui, je crois, peuvent influencer les opinions des gens sur de nombreux sujets.

## Que pensez-vous de l’ensemble de données créé dans ce travail?

Je pense que ce jeu de données sera très utile, surtout pour l'entraînement de modèles afin de mieux comprendre la propagande en Kinyarwanda et pour aider à lutter contre la désinformation de manière plus large. Aujourd'hui, nous nous appuyons fortement sur les outils d'IA, et beaucoup d'entre eux génèrent déjà du Kinyarwanda bien qu'ils ne soient pas très bons, mais ils ont encore du mal avec l'analyse morphologique de mots simples. Si ces systèmes ne comprennent pas la propagande, ils peuvent aussi en générer. Je pense que cet ensemble de données peut aider à améliorer la fiabilité et la crédibilité de tels systèmes d’IA.

Figure 4 : Extrait d'une interview avec un locuteur natif du Kinyarwanda.
