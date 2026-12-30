> Machine translation (fr) of "When Audit Quality Fails to Predict Downstream Utility: Synthetic-Data Selection for Low-Resource Classification" by Xuan-Bach Le, Phat T. Tran-Truong, Son Ha Xuan, https://aclanthology.org/2026.findings-emnlp.1184/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Quand la qualité de l'audit ne permet pas de prédire l'utilité en aval : sélection de données synthétiques pour la classification à faibles ressources*

Xuan-Bach Le, Phat T. Tran-Truong, Son Ha Xuan

**Affiliations**  
Xuan-Bach Le1†‡  
Phat T. Tran-Truong1†  
Son Ha Xuan2  
1Ho Chi Minh City University of Technology (HCMUT),  
Vietnam National University Ho Chi Minh City, Ho Chi Minh City, Vietnam  
2RMIT University, Vietnam  
  


## Résumé

La sélection de données synthétiques consciente de la qualité suppose que les exemples hautement évalués par un juge LLM aideront à l'apprentissage en aval. Nous testons cette hypothèse dans un replay contrôlé à travers deux tâches de classification de langues africaines peu dotées, quatre langues et sept sélecteurs. Six sélecteurs conservent 64 exemples par cellule tâche-langue. CoSDA-V2 donne la plus haute correction d'étiquette jugée (0,904 contre 0,767 pour naïve) et le score de raccourci mesuré le plus bas, mais AlpaGasus devance CoSDA-V2 sur le Macro-F1 en aval à la fois dans le replay principal (0,202 contre 0,163) et le réajustement à trois graines (0,193 contre 0,157).

L'ajout de la porte stricte de l'audit à AlpaGasus réduit le Macro-F1 de 0,029, dû à une cellule où seulement 31 des 64 candidats survivent. Étant donné que la porte modifie la composition du pool et la taille de l'ensemble d'entraînement, cette comparaison mesure leur effet conjoint. LESS passe également en dessous de naïve lorsque le top-k sans contrainte fait que l'équilibre des étiquettes s'effondre, mais se rétablit avec des quotas. À ce budget, les contraintes de conservation expliquent davantage les différences observées qu'un avantage de classement constant. Dans cette répétition, les scores d'audit ne prédisent pas de manière fiable l'utilité en aval. Nous recommandons donc de rapporter les deux métriques pour les mêmes ensembles retenus.

## 1 Introduction

Les données synthétiques réduisent les coûts de supervision, mais créent un problème de sélection : les générateurs produisent plus de candidats que les apprenants ne peuvent utiliser, avec des variations en termes d’exactitude, de redondance, de fuite, de raccourcis et de couverture. Les méthodes existantes classent par qualité jugée, qualité avec complexité et diversité, influence de validation, ou un modèle de qualité appris (Chen et al., 2024 ; Liu et al., 2024 ; Xia et al., 2024 ; Wettig et al., 2024). Les travaux sur les données sélectionnées utilisent des ensembles choisis à la main (Zhou et al., 2023). Nous testons si ces signaux prédisent l'utilité sous un budget fixe apparié dans une classification multilingue à faibles ressources.

p01-01.png

Figure 1 : Tous les sélecteurs lisent les mêmes enregistrements d'audit et conservent 64 exemples, à l'exception de gate-underfilled AlpaGasus+HR. Les scores d'audit et Macro-F1 induisent des classements de sélecteurs différents.

Nous effectuons un replay contrôlé sur huit cellules de tâches-langues de MasakhaNEWS (Adelani et al., 2023) et AfriSenti (Muhammad et al., 2023) : classification de sujets d'actualités et de sentiments en amharique, haoussa, swahili et yoruba. Tous les sélecteurs lisent les mêmes enregistrements d'audit (Figure 1), donc seule la règle de sélection change. Nous comparons Naive avec AlpaGasus, DEITA, un contrôle local utilité-plus-diversité, CoSDA-EQ, CoSDA-V2 et AlpaGasus+HR. §4.4 implémente LESS lui-même (Xia et al., 2024). Nous limitons nos affirmations à ce replay contrôlé.

Ce qu'on a trouvé. Chaque sélecteur conscient de la qualité surpasse le naïf en termes de LC, Q et de taux de rejet strict résiduel. CoSDA-V2 mène en LC avec 0,904 contre 0,767 pour le naïf et a le score de raccourci le plus bas, tandis qu'AlpaGasus mène en Macro-F1. La moyenne intra-cellule du Spearman entre LC et Macro-F1 est ρ=0,04 sur les cinq sélecteurs principaux et −0,002 sur sept sélecteurs et trois graines. Deux des trois canaux sans juge classent également les sélecteurs différemment de Macro-F1, donc le désaccord n'est pas spécifique au juge principal.

Ce que nos analyses suggèrent. L'ajout de la barrière stricte à AlpaGasus abaisse la moyenne Macro-F1 de 0,029 sur trois graines. Les nouvelles en amharique dominent ce changement : seulement 31 des 64 candidats survivent et Macro-F1 chute de 0,252, tandis que l’effet net sur les sept autres cellules est de +0,003. LESS termine également en dessous de naïve lorsque top-k sans contrainte met 77 % de son pool dans une seule étiquette, mais atteint 0,278 sous quotas. Les deux comparaisons mettent en cause les contraintes de rétention, bien qu'aucune ne sépare le classement, la composition et la taille de l'ensemble d'entraînement (§5.1).

Contributions. Nous apportons trois contributions. Premièrement, nous définissons cinq canaux individuels pour auditer un pool retenu avant l'entraînement, couvrant l'utilité, la fuite, le raccourci, la diversité et la cohérence contre-factuelle, avec une décision de rejet strict fixe (§2). Deuxièmement, nous évaluons sept sélecteurs dans un replay apparié de 8 cellules et testons si les classements d'audit et d'aval s'accordent entre les cellules, les graines, les modèles de base et les juges (§3 à §5). Troisièmement, nous publions les enregistrements d'audit par candidat, les pools retenus et un registre d'affirmations qui retrace chaque agrégat rapporté jusqu'à sa source (§A).

## 2 CoSDA : un audit contrefactuel

Nous utilisons CoSDA pour rendre un pool sélectionné inspectable avant qu'il n'atteigne l'entraînement. Chaque sélecteur que nous comparons lit le même enregistrement par candidat, de sorte que toute différence entre leurs pools est interprétable par rapport à une trace partagée.

Configuration. Pour la tâche t, la langue ℓ et le budget de référence b, soit G<sub>t,ℓ,b</sub> l'ensemble de semences de référence. Le générateur retourne un pool de candidats X<sub>t,ℓ,b</sub> avec un multiplicateur m, et chaque x<sub>i</sub> porte une étiquette proposée y<sub>i</sub>, des métadonnées du générateur, des ID de graine source, et un ID de paire contrefactuel. Notre replay utilise Qwen2.5-14B-Instruct (Qwen Team, 2024) avec p=0.95 et T=0.8 comme générateur, Qwen2.5-32B-Instruct-AWQ comme juge, et XLM-RoBERTa base (Conneau et al., 2020) comme classifieur. L'invite de génération fixe la tâche, la langue, le schéma d'étiquettes, les exemples de graines, le format de sortie et une clause de comportement interdit interdisant les graines copiées ou le texte réservé et les traductions littérales du gabarit anglais. L'annexe B reproduit le gabarit, dont l'indication de longueur diffère selon la tâche.

Construction de paires contrefactuelles. CoSDA construit des paires minimales spécifiques à la tâche c<sub>i</sub> = (x<sub>i</sub>, x′<sub>i</sub>) pour demander si un candidat se comporte comme un exemple étiqueté. Le générateur inverse l'indice de sujet ou de sentiment tout en maintenant la langue, le registre et le contenu hors étiquette fixes, et l'étiquette inversée attendue y′<sub>i</sub> alimente C<sub>i</sub>. Le taux de passage de la barrière C<sub>i</sub>, C<sub>i</sub> ≥ 0,6, varie selon les langues à 33,4% pour l'amharique, 52,9% pour le haoussa, 55,2% pour le swahili et 58,9% pour le yoruba. L'amharique entre donc dans la sélection avec un pool contrefactuel utilisable beaucoup plus petit, et cette asymétrie est importante dans §5.1. Le validateur est délibérément spécifique à la tâche, donc étendre CoSDA à d'autres familles de tâches signifie définir la transformation correspondante.

Canaux d'audit. Chaque candidat reçoit cinq scores normalisés dans [0, 1] :

p02-patch01.png

Nous définissons l'utilité U<sub>i</sub> comme la moyenne de la note de qualité du juge (ou de la confiance du générateur lorsqu'aucun juge n'a été exécuté), de la confiance qu'un enseignant LaBSE-centroïde ajusté sur G<sub>t,ℓ,b</sub> attribue à y<sub>i</sub>, et d'un vote d'étiquette de voisin de référence k=5 dans l'espace LaBSE (Feng et al., 2022). Nous utilisons un enseignant centroïde parce qu'en affiner un sur 64 exemples est instable. Nous mesurons la fuite observable L<sub>i</sub> comme le maximum d'un indicateur de chevauchement exact de 10-grammes E<sub>i</sub> par rapport à l'union dev et test, le plus grand Jaccard de shingle de 5-grammes J<sub>i</sub> par rapport à tout élément réservé (Broder, 1997), et B<sub>i</sub>, un cosinus LaBSE rééchelonné de sorte que seule la similarité supérieure à 0,85 contribue.

Notre score de raccourci H<sub>i</sub> est un score de risque d'artefact borné, une somme pondérée fixe ∑<sub>k</sub> w<sub>k</sub>φ<sub>k</sub> sur les occurrences de mot-étiquette, les marqueurs de gabarit, l'atypicité de longueur, un proxy d'entité et le ratio de ponctuation. Il s'agit d'une heuristique plutôt que d'une sonde entraînée, donc elle signale les régularités de surface plutôt que de certifier leur absence. Nous calculons la diversité D<sub>i</sub> comme un moins le cosinus LaBSE maximum de x<sub>i</sub> par rapport aux graines de référence, une fois et non mis à jour au fur et à mesure de la sélection. Nous définissons la cohérence contrefactuelle C<sub>i</sub> en mettant à l'échelle la cote de validité du juge v<sub>cf</sub> avec un terme d'enseignant souple qui récompense la masse de probabilité sur l'étiquette inversée attendue y′<sub>i</sub>. Nous utilisons un terme doux plutôt qu'un indicateur dur car l'enseignant est bruyant à ce budget.

Le même enregistrement stocke les deux champs de juge que les sélecteurs de qualité uniquement consomment, l'exactitude de l'étiquette et la qualité. L'exactitude de l'étiquette se trouve en dehors de S <sub>i</sub>, tandis que la qualité y entre via U <sub>i</sub>, et nous gardons les deux afin que la qualité face au juge et l'utilité en aval puissent être comparées sur des pools identiques. Chaque métrique d'audit dans §4 est moyennée sur le pool retenu de chaque sélecteur, 64 exemples à l'exception des deux cellules AlpaGasus+HR sous-remplies, de sorte que les canaux d'audit et Macro-F1 décrivent le même ensemble d'entraînement. Un candidat viole la barrière lorsqu'il franchit un seuil fixe de fuite, de raccourci ou de cohérence contrefactuelle, de sorte que le taux que nous rapportons est le taux de violation résiduel à l'intérieur.

La barrière de rejet strict et le score souple. L’audit définit une barrière stricte,

p03-01.png

avec τ<sub>L</sub>=0.15, τ<sub>C</sub>=0.60, et τ<sub>H</sub>=0.70 fixés avant le replay, à côté d'un score souple de cinq termes

p03-02.png

avec α<sub>U</sub> =1.0, α<sub>C</sub>=0.75, α<sub>D</sub>=0.50, α<sub>L</sub>=1.0, α<sub>H</sub>=0.75. Les deux appartiennent à l'enregistrement d'audit, et nos deux sélecteurs diffèrent dans la règle de classement et dans la quantité d'autorité que chacun donne à la porte (§5.1).

CoSDA-EQ et CoSDA-V2. CoSDA-EQ traite le rejet comme une préférence plutôt que comme un veto, classant par S<sub>i</sub> les candidats ayant franchi la barrière et les complétant avec les rejetés qui obtiennent les scores les plus élevés sur le même S<sub>i</sub>.

CoSDA-V2 abandonne complètement le rejet dur. Chaque candidat reste éligible, et les seuils ne reviennent que sous forme de pénalités graduées et de petits bonus,

p03-03.png

avec un bloc de jugement P<sub>i</sub> = 1,25 LC<sub>i</sub> + 0,85 Q<sub>i</sub> + 0,45 f<sub>i</sub> + 0,35 κ<sub>i</sub> + 0,35 U<sub>i</sub> sur la justesse des étiquettes jugées, la qualité, la fluidité et la plausibilité culturelle, un bloc d'audit A<sub>i</sub> = 0,65 C<sub>i</sub> + 0,45 D<sub>i</sub>, et une pénalité de risque

p03-04.png

où λ<sub>i</sub> est la suspicion de fuite du juge et (·)+ la partie positive, et β<sup>s</sup><sub>i</sub>, β<sup>r</sup><sub>i</sub> marquent les candidats franchissant la barrière stricte et une barrière relâchée (τ<sub>C</sub>→0.45).

Nous avons construit V2 de cette façon parce que les variantes précédentes à barrière rigide conservaient les candidats à score élevé, mais laissaient trop peu de couverture dans les cellules avec les plus petits pools utilisables. Puisque V2 ne retire jamais un contrevenant, son taux de rejet dur résiduel peut rester au-dessus de zéro.

Chaque sélecteur, sauf le naïf, conserve ses k meilleurs sous des quotas par étiquette arrondis à la distribution a priori de la référence et un plafond de trois candidats par graine source, le surplus étant différé et utilisé comme complément. Nous avons calibré τ<sub>L</sub> et les poids α sur une partition de setswana mise de côté en dehors du replay et fixé τ<sub>H</sub> et τ<sub>C</sub> par protocole. Les coefficients S<sup>V2</sup><sub>i</sub> ont été fixés à la main avant le replay et n'ont pas été ajustés sur les cellules rapportées. Nous ne publions pas l'exécution de calibration. Nous traitons donc ces valeurs comme des choix de protocole fixes, et non comme des dérivations reproductibles (voir Limitations).

## 3 Configuration expérimentale

Tâches et langues. Nous évaluons un replay de 8 cellules sur la classification de sujets d'actualité MasakhaNEWS (Adelani et al., 2023) et la classification de sentiments AfriSenti (Muhammad et al., 2023), en amharique, haoussa, swahili et yoruba. Le Macro-F1 est la métrique dans chaque cellule, et le tableau 8 de l'annexe donne les partitions et la provenance. Nous traitons chaque cellule indépendamment et agrégeons après avoir inspecté les résultats par cellule, puisque trois de nos huit s'avèrent quasi-dégénérées.

Protocole à faibles ressources. Chaque cellule nous donne b=64 exemples de référence et un multiplicateur de génération m=3, donc chaque sélecteur choisit 64 exemples synthétiques parmi environ 3b candidats. Notre replay principal est déterministe à la graine 13, ce qui signifie que chaque sélecteur tire du même pool de candidats soutenu par trace dans chaque cellule. Cela rend la comparaison un test intra-ensemble des critères de sélection plutôt que de générations échantillonnées indépendamment.

Génération et scoring. Tous les sélecteurs lisent un pool de candidats partagé par cellule, noté selon §2 avec des signaux de qualité du générateur et du juge, l'accord enseignant centroïde, des vérifications de diversité et de fuite basées sur LaBSE (Feng et al., 2022), des vérifications de quasi-doublons par chevauchement de shingles (Broder, 1997), des caractéristiques de raccourci et des scores contrefactuels.

Les sélecteurs. Sept sélecteurs lisent ce pool. Tous les sélecteurs sauf Naive appliquent les mêmes contraintes de quotas d'étiquettes et de graines sources. Six conservent 64 exemples dans chaque cellule. AlpaGasus+HR conserve 31 et 50 dans deux cellules et 64 ailleurs. (1) Naive mélange le pool au niveau de la graine aléatoire de la cellule et conserve 64 candidats, sans utiliser de signal d'audit et, contrairement aux autres, sans contrainte d'équilibrage.

(2) Le sélecteur de type AlpaGasus (Chen et al., 2024) conserve les 64 meilleurs selon la qualité jugée. (3) Le sélecteur de type DEITA (Liu et al., 2024) conserve les 64 meilleurs selon la qualité jugée, la diversité des plongements et un proxy de complexité basé sur la longueur. (4) Le contrôle U+D classe par U<sub>i</sub>+0.25D<sub>i</sub>, un proxy d'ajustement à la référence. §4.4 implémente en outre LESS lui-même (Xia et al., 2024) et compare les deux. AlpaGasus et DEITA sont des réimplémentations à budget égal des critères publiés. La ligne U+D est un contrôle local, pas une réimplémentation de LESS. (5) CoSDA-EQ classe les candidats ayant passé la porte par S<sub>i</sub> et complète avec les rejetés les moins risqués. (6) CoSDA-V2 est notre reranker préservant le budget, qui n'applique aucune porte et prend les 64 premiers selon S<sup>V2</sup><sub>i</sub> (§2). (7) AlpaGasus+HR est le sélecteur d'ablation pour §5.1. Il applique la barrière stricte de l'audit, celle que CoSDA-V2 refuse d'utiliser, et classe les survivants par le score d'AlpaGasus. Nous réglons également finement une référence Gold-only sur les exemples gold seuls et la rapportons en Annexe C, en la gardant hors de la comparaison principale puisqu'elle n'a pas de pool synthétique à auditer.

Modèles et métriques. Nous affinons le chemin de classification déterministe Hugging Face utilisé dans le replay CoSDA et rapportons Macro-F1. Dans chaque cellule, nous nous entraînons sur l'union des 64 graines de référence et des exemples synthétiques retenus par le sélecteur, donnant 128 lignes pour chaque sélecteur sauf AlpaGasus+HR, dont la porte ne laisse que 31 et 50 candidats dans deux cellules. Les graines de référence sont identiques entre les sélecteurs, donc l'ensemble synthétique retenu est la seule chose qui varie. Nous calculons des métriques d'audit sur les exemples retenus de chaque sélecteur, à savoir LC, Q, cohérence contrefactuelle C, fuite L, raccourci H et taux de rejet dur résiduel. Le replay principal utilise la base XLM-RoBERTa (Conneau et al., 2020), et le §4.4 répète l’ajustement avec la base AfroXLMR (Alabi et al., 2022) sur les mêmes pools.

Replay prolongé. Nos nouveaux sélecteurs, le réajustement multi-graine et le second modèle de base réutilisent tous les pools retenus de graine-13, donc les canaux d'audit ne peuvent pas bouger et seul l'ajustement en aval est recalculé. L'extension s'élève à 224 réglages fins supplémentaires, couvrant 7 sélecteurs sur 8 cellules aux graines 13/21/42 sur XLM-R, plus 7×8 sur AfroXLMR à la graine 13. Il s'est exécuté sur un matériel différent de celui du replay original, et le Macro-F1 par sélecteur varie jusqu'à 0,048 par rapport au tableau 1, ce qui suffit à reclasser les sélecteurs à la graine partagée. Nous utilisons cette différence uniquement pour documenter la sensibilité de l'implémentation, et nous rapportons chaque pipeline séparément plutôt que de mettre en commun leurs valeurs Macro-F1 absolues.

p04-01.png

Tableau 1 : Canaux d'audit et utilité en aval sur les mêmes pools retenus, moyennés sur 8 cellules (graine 13). Rej. est le taux de rejet strict résiduel. Chaque sélecteur conscient de la qualité surpasse le naïf sur LC, Q, C et Rej., mais seul AlpaGasus gagne également en aval.

## 4 Résultats: L'écart entre la qualité et l'utilité

Nous comparons les sélecteurs à l'aide de deux quantités dérivées du juge, chacune étant la moyenne sur le pool retenu de ce sélecteur : la justesse de l'étiquette (LC), la confiance du juge que y<sub>i</sub> est correct pour x<sub>i</sub>, et la qualité (Q), son évaluation globale de l'adéquation pour l'ajustement fin. Classer les sélecteurs selon ces scores d'audit puis selon la Macro-F1 donne deux ordres qui divergent, au sein des cellules et à travers trois graines ainsi que dans le replay principal, bien que l'ampleur de l'écart dépende du modèle de base et du juge.

## 4.1 L’écart

Chaque sélecteur sensible à la qualité dans le tableau 1 surpasse le Naive sur LC, Q, C et le rejet strict résiduel, et tous sauf DEITA également sur le raccourci H, même si les méthodes individuelles n'optimisent pas chaque canal directement. Notre taux de rejet dur est le taux résiduel parmi les exemples retenus, donc il décrit ce qu'un sélecteur transmet à l'entraînement (§2). Notre évaluation en aval donne un ordre différent. AlpaGasus est le seul sélecteur qui surpasse le Macro-F1 Naive, de 0,036, tandis que DEITA, CoSDA-EQ et CoSDA-V2 tombent en dessous du Naive malgré des profils d'audit meilleurs, et CoSDA-EQ seul conserve le même rang dans les ordres d'audit et d'évaluation en aval. Nous mesurons le Spearman au niveau du sélecteur entre la moyenne LC et la moyenne Macro-F1 à ρ=0,10, et entre hard-reject et Macro-F1 à ρ=0,20, mais avec cinq sélecteurs nous les traitons comme descriptifs.

Nous testons ensuite si le décalage dépend des scores dérivés des juges. Trois canaux n'utilisent pas de champ de juge. Orientée de manière à ce que plus soit mieux, la diversité est inversement classée avec Macro-F1 (ρ= −1.00) et la fuite de même (−0.40), tandis que le raccourci est faiblement aligné (+0.20). Il s'agit de vérifications descriptives plutôt que de preuves que chaque canal d'audit diverge de l'utilité, et nous ne les combinons pas car leurs échelles diffèrent d'un ordre de grandeur. La cohérence contrefactuelle est assistée par le juge, puisque C<sub>i</sub> met à l'échelle la note de validité du juge, et le taux de rejet résiduel en hérite. Le désaccord apparaît donc dans les canaux qui ne lisent aucun champ de juge.

p05-01.png

Tableau 2 : Comparaison des leaders de l'audit et de l'aval. CoSDA-V2 mène trois des quatre rangées d'audit, tandis qu'AlpaGasus a un Macro-F1 plus élevé. Les caractères gras indiquent la meilleure valeur. Les victoires par cellule sont comptées sur le Macro-F1 non arrondi : sent./yor est une victoire d'AlpaGasus de 0,0006 qui est arrondie à une égalité dans le tableau 11 de l'annexe.

## 4.2 Meneur d'audit vs. meneur en aval

Notre comparaison des deux leaders isole le désaccord pratique (Tableau 2). CoSDA-V2 obtient de meilleurs scores sur trois des quatre mesures d'audit affichées, à savoir LC, le taux de rejet dur résiduel et C, étant en retrait de 0,003 sur Q par rapport à AlpaGasus, mais AlpaGasus entraîne le classifieur le plus fort de 0,039 Macro-F1. Étant donné que chaque sélecteur gagne trois cellules et que deux sont à égalité, cette différence globale reflète l'ampleur des effets au niveau des cellules plutôt qu'un sélecteur uniformément meilleur.

Rangs intra-cellule. Nous utilisons des corrélations intra-cellule parce que chaque sélecteur est alors confronté au même pool et ensemble de test, ce qu'un agrégat sur huit cellules hétérogènes ne peut garantir (Figure 2). Leurs signes se sont répartis également, quatre positifs, y compris les nouvelles swahili à +0,87 et le sentiment haoussa à +0,90 et quatre négatifs, avec une moyenne de +0,04 et une médiane de 0,00. Nous interprétons donc l'alignement comme étant hétérogène et instable plutôt que comme une relation uniformément négative, et nous traitons cela comme notre statistique principale.

## 4.3 Robustesse

Hétérogénéité cellulaire. Nos analyses de sensibilité révèlent deux formes distinctes d'hétérogénéité. D'abord, la moyenne proche de zéro −0.004 pour CoSDA-V2 contre naive repose sur une seule cellule : deux sont fortement positives, les nouvelles en swahili à +0.129 et le sentiment en haoussa à +0.206, et le retrait du sentiment en haoussa seul déplace la moyenne à −0.034, en ligne avec DEITA et CoSDA-EQ (Tableau 11 de l'annexe, Tableau 13, Figure 5). Nous ne lisons donc pas l'agrégat comme un avantage stable de V2. Deuxièmement, trois cellules sont quasi dégénérées, avec les cinq sélecteurs couvrant moins de 0.07 Macro-F1. Après les avoir supprimées, le Spearman LC-to-F1 grimpe à +0.50, mais AlpaGasus conserve une avance plus large sur CoSDA-V2 (Annexe C). Le sous-ensemble informatif montre donc un alignement plus étroit des rangs sans éliminer le désaccord entre les deux leaders.

p05-02.png

Figure 2 : Corrélation de Spearman intra-cellule entre la justesse des étiquettes jugées et la Macro-F1, calculée à travers les sélecteurs à l'intérieur de chaque cellule. Quatre cellules sont positives et quatre négatives, avec une moyenne de +0,04.

Incertitude. Le rééchantillonnage des 8 cellules donne des intervalles à 95% sur la moyenne delta par rapport à naive de [−0.079, +0.078] pour CoSDA-V2 et [−0.022, +0.093] pour AlpaGasus. Sur les cinq cellules non dégénérées, [−0.114, +0.133] à une moyenne de +0.007 et [−0.015, +0.137] à une moyenne de +0.070. Les deux intervalles contiennent zéro, donc nous ne concluons pas que CoSDA-V2 ou AlpaGasus améliore la Macro-F1 naive. Nous observons toujours une différence entre les ordres d'audit et les ordres de classement en aval, mais ces intervalles bornent l'amélioration en aval et ne quantifient pas l'incertitude de cette différence.

Améliorations de l'audit. CoSDA-V2 augmente la LC de 17,9 % par rapport à la naïve, et CoSDA-EQ réduit le rejet dur résiduel de 77,5 % par rapport à la naïve tout en augmentant le C de 0,587 à 0,686. Il s'agit de propriétés mesurées sous les canaux d'audit définis. La section 5 aborde la manière dont les pools avec des scores d'audit plus élevés peuvent encore terminer en retard sur Macro-F1.

## 4.4 Replay étendu

Notre replay principal fige une graine, un modèle de base, un juge et cinq sélecteurs. Nous avons relâché chacun à tour de rôle sur les pools seed-13, donc les colonnes d'audit ne peuvent pas bouger et seul l'ajustement en aval ou le juge change.

Trois graines. Le réajustement des sept sélecteurs aux graines 13, 21 et 42 (tableau 3) montre que l'ordonnancement en aval est sensible aux graines même si les pools retenus et leurs scores d'audit sont fixes. CoSDA-V2 passe de la deuxième place sur sept avec la graine 13 à la sixième avec la graine 21 et à la dernière avec la graine 42, et le Spearman entre LC et F1 au niveau du sélecteur évolue de +0,46, +0,43 et −0,29 pour les mêmes graines. Notre statistique intra-cellule change également de signe, sur une plage plus étroite, à +0.006, +0.233 et −0.246. Sa valeur seed-13 est de +0,006 ici et de +0,04 dans la Figure 2, car ce pipeline classe sept sélecteurs au lieu de cinq et les réajuste sur un matériel différent, de sorte que les deux ne sont pas interchangeables. Nous ne traitons donc aucune graine unique comme une estimation stable de l'alignement audit-utilité. Les moyennes conservent l'inversion, avec CoSDA-V2 le pire en Macro-F1 à 0,157 et AlpaGasus le meilleur à 0,193.

p06-01.png

Tableau 3 : Replay étendu sur les pools graine-13, triés par audit LC. CoSDA-V2 se classe dernier en XLM-R Macro-F1 moyen sur trois graines mais deuxième sous AfroXLMR à la graine 13. Les valeurs après ± sont l'écart-type de la graine.

p06-02.png

Tableau 4 : Vraie LESS contre les sélecteurs avec lesquels elle entre en compétition, huit cellules à la graine 13 sous une boucle d'entraînement identique. Les valeurs absolues ne sont pas comparables au Tableau 1, qui utilisait un pipeline différent.

Un sélecteur sensible à la validation. Un sélecteur qui optimise directement l'ajustement en aval est la comparaison la plus pertinente pour notre affirmation, nous avons donc implémenté LESS (Xia et al., 2024) sur ces pools : échauffement LoRA avec AdamW sur quatre points de contrôle, gradients individuels, préconditionnement Adam dans l'espace complet des paramètres, gradients de validation simples et le cosinus pondéré par les points de contrôle de sa Définition 3.1, calculé exactement plutôt que par la projection aléatoire de l'article. Le tableau 4 le rapporte à côté de ses concurrents sous une boucle d'entraînement identique.

Comme spécifié, LESS termine en dernier, en dessous de naive, et nos comparaisons impliquent sa règle de sélection plutôt que ses scores. LESS classe les candidats puis prend un top-k global simple sans contrainte d'équilibre, ce qui, avec un budget de 64 exemples, place 77 % du pool retenu dans une seule étiquette en moyenne et 98 % dans les quatre cellules de sentiment, tandis que Macro-F1 fait la moyenne sur les classes. Le classement lui-même est instructif : en gardant les 64 derniers au lieu des 64 premiers, les nouvelles en swahili passent de 0,181 à 0,012. Étant donné les quotas d'étiquettes que reçoivent les autres sélecteurs, LESS atteint 0,278, proche d'AlpaGasus à 0,288. Nous ne considérons pas cela comme une preuve contre la notation consciente de la validation. Sous le protocole des 64 exemples, l'application des quotas d'étiquettes déplace LESS de 0,140 Macro-F1, tandis que le changement de classement sous les mêmes quotas le déplace de 0,019 au maximum. Dans ce replay, la composition de l'ensemble domine la différence entre les règles de classement que nous testons.

Un second modèle de base. Le réajustement des mêmes pools avec AfroXLMR base (Alabi et al., 2022), un encodeur spécialisé pour les langues africaines, modifie la relation entre l'apprenant et le classement (Appendice Figure 4). Par rapport aux ajustements XLM-R graine-13 du pipeline étendu, chaque sélecteur gagne, le moins gagnant étant naive à +0,118, le Spearman intra-cellule passe de +0,006 à +0,21, et CoSDA-V2 est deuxième à 0,344 contre 0,321 pour AlpaGasus, tandis que naive reste le pire à 0,266. Parce que nous évaluons AfroXLMR à une seule graine, nous interprétons l'écart plus étroit comme une interaction du modèle de base et ne l'attribuons pas à la représentation de la langue. Les deux classements s'alignent mieux avec le modèle de base au score le plus élevé, de sorte que l'écart que nous mesurons dépend de l'apprenant ainsi que du pool retenu.

Trois juges. Nous avons réévalué l'exactitude des étiquettes sur les mêmes pools avec deux juges supplémentaires. Qwen2.5-14B-Instruct, notre générateur, est un modèle plus petit de la même famille que notre juge principal, tandis que Phi-3.5-mini-instruct (Abdin et al., 2024) change à la fois la famille et la taille. Chacun a noté 1 523 enregistrements candidats, dont 1 521 et 1 502 ont retourné un score utilisable. Le tableau 5 rapporte la justesse moyenne des étiquettes pour tous les sept sélecteurs sous les trois juges, avec la corrélation de Pearson inter-juges dans la dernière ligne.

Nos juges supplémentaires (tableau 5) séparent le criblage grossier du classement fin. Qwen-14B maintient chaque sélecteur conscient de la qualité au-dessus du sélecteur Naive et est en corrélation avec notre juge original à Pearson +0,73. Phi-3.5 affaiblit cette séparation, ne corrélant qu'à +0,29 et plaçant trois des six en dessous de Naive. Plus important encore, aucun juge ne reproduit l'ordre parmi les sélecteurs conscients de la qualité: le contrôle U+D mène sous les deux remplacements, à 0,557 et 0,426, et CoSDA-V2 tombe au troisième rang sous Phi-3.5. Nous interprétons donc LC comme une mesure de filtrage spécifique au juge plutôt qu'un classement stable de sélecteurs.

p07-01.png

Tableau 5 : Exactitude des étiquettes selon trois juges sur les mêmes pools. Qwen-14B préserve la séparation entre les sélecteurs conscients de la qualité et les sélecteurs naïfs, contrairement à Phi-3.5.

Le juge suit-il les étiquettes humaines? Nous avons vérifié le juge par rapport aux étiquettes de référence annotées par des humains. Nous avons tiré 320 éléments étiquetés par des humains, 160 par tâche, et nous avons noté chacun deux fois, une fois correctement étiquetés et une fois avec des étiquettes inversées, ce qui donne 640 présentations. Il accepte une étiquette correcte dans 50,3 % des cas et une étiquette inversée dans 14,1 % des cas, soit un accord de 68,1 %, une marge de 36,25 points avant arrondissement, que l'enregistrement publié indique comme 36,3. La marge est bien plus large sur le sujet d'actualité, 56,9 % contre 6,2 %, que sur le sentiment, 43,8 % contre 21,9 %. Nous utilisons ceci uniquement comme preuve que le juge sépare les étiquettes correctes des étiquettes inversées sous une seule invite, et non comme validation du texte généré. Nous ne divulguons pas les jugements bruts ou la règle d'acceptation.

## 5 Interpréter le désaccord entre l'audit et l'utilité

Nous examinons ensuite pourquoi notre classement d'audit et notre classement en aval divergent. Les scores d'audit par exemple et la mesure de l'utilité d'entraînement au niveau de l'ensemble mesurent différentes propriétés du même pool, et les données de traçage n'identifient pas un seul mécanisme. Ils soutiennent trois interprétations bornées, que nous traitons comme des explications à tester plutôt que comme une décomposition causale.

Risque résiduel et sous-remplissage de la barrière. Nous demandons d'abord si le risque d'audit résiduel est associé à une perte en aval. CoSDA-V2 ne rejette rien, donc son taux de violation résiduelle ne peut pas mesurer le sous-remplissage. Ce taux est néanmoins plus élevé lorsque V2 perd face à naive, avec une moyenne de 0,23 sur ces cinq cellules contre 0,08 dans les deux où il gagne, et corrélé à −0,56 avec le delta V2-moins-naive (p=0,15, permutation bilatérale). Avec huit cellules, nous interprétons cela comme une association descriptive. §5.1 teste ensuite une hypothèse distincte, selon laquelle l'application de la barrière stricte réduit le support disponible pour le classifieur lorsque trop peu de candidats survivent.

La diversité n’explique pas l’avance d’AlpaGasus. Le classement par qualité pourrait préserver davantage de variété, bien que la mesure D<sub>i</sub> évalue la distance par rapport à la référence plutôt que la couverture au sein du pool. AlpaGasus obtient un score D=0,590, le plus faible des cinq sélecteurs, inférieur à naïve à 0,599 et inférieur aux deux variantes de CoSDA à 0,602 et 0,604, tandis que DEITA, qui optimise la diversité, obtient le score le plus élevé à 0,649 et termine toujours dernier en aval (tableau 10 de l’annexe). Nos données excluent donc la distance moyenne par rapport à la référence comme explication, mais elles n'identifient pas pourquoi AlpaGasus est en tête. Une possibilité est le support de frontière de décision apporté par des exemples qui obtiennent de bons scores de qualité jugée mais échouent à la porte contrefactuelle de l'audit.

Résolution limitée dans les scores du juge. Nous observons une plage comprimée dans les deux canaux de jugement : chaque sélecteur obtient au moins 0,76 en LC avec le champ regroupé près de 0,90, tandis que Q se situe dans [0,66, 0,75], et les deux classent les sélecteurs presque à l'identique à +0,90. Nous émettons l'hypothèse que cette compression limite leur capacité à distinguer les différences de sélecteur à l'échelle à laquelle Macro-F1 répond. Notre vérification multi-juges (§4.4) soutient l'affirmation plus large de sensibilité du classement, puisque l'ordre fin change d'un juge à l'autre tandis que la séparation grossière est plus stable, mais elle ne mesure pas directement la saturation.

Ce que nos preuves distinguent. Les trois interprétations sont non exclusives. Seul le premier reçoit une intervention directe (§5.1), tandis que les deux autres reposent sur des données de traçage.

## 5.1 Ablation

L'hypothèse de sous-remplissage soutient que le filtrage strict d'audit retire le soutien dont le classifieur a besoin. CoSDA-V2 lui-même ne fait jamais de rejet strict (§2), donc nous ne pouvons pas tester cela en supprimant une étape de V2. Nous testons la porte directement à la place. AlpaGasus+HR applique la barrière stricte de l'audit et classe les survivants selon le score de qualité jugée d'AlpaGasus, en maintenant la règle de classement fixée à celle du leader en aval. Il mesure ce que le filtrage strict coûte à un sélecteur fort, ce qui est précisément le choix que CoSDA-V2 refuse de faire.

Le tableau 6 et la figure 3 localisent le coût. L'ajout de la porte coûte 0.029 de Macro-F1 moyen sur trois graines, et une cellule domine cette moyenne : dans les actualités en amharique, la porte n'admet que 31 des 64 candidats que le budget prévoit, et le Macro-F1 chute de 0.252. L'amharique a également le taux de passage C<sub>i</sub> le plus faible de nos quatre langues, 33.4 % contre 52.9 % à 58.9 % ailleurs, donc la porte réduit son pool le plus durement dans la cellule où la perte apparaît. Une pénurie plus légère ne le reproduit pas, car les actualités en haoussa conservent 50 des 64 et gagnent toujours 0,026.

p08-01.png

Tableau 6 : Application de la barrière stricte de l'audit au classement d'AlpaGasus, moyenné sur les graines 13/21/42. Le pool HR compte les candidats survivant à la barrière pour un budget de 64. La moyenne est dominée par news/amh.

p08-02.png

Figure 3 : Effet de l'ajout de la porte stricte de l'audit à AlpaGasus, par rapport au nombre de candidats qui y survivent. La perte moyenne est dominée par la seule cellule où le pool survivant tombe bien en dessous du budget de 64 exemples.

Notre ablation soutient une conclusion étroite: dans ce replay, le coût mesuré se concentre dans la cellule unique avec un sous-remplissage sévère. Sur les six cellules avec suffisamment de candidats survivants, son effet moyen est de −0.001, avec des effets au niveau des cellules entre −0.067 et +0.066 qui s'annulent plutôt que de disparaître, et sent./swa, dont le pool chevauche celui d'AlpaGasus à 63/64, ne bouge dans aucune graine. Comme le contraste ajoute la porte tout en maintenant le classement fixe, ce n'est pas une preuve que les canaux contre-factuels et de raccourci classent mal les candidats. Nous ne pouvons pas dire si la perte des actualités en amharique provient du nombre réduit de candidats ou de la composition du pool survivant, puisque les deux changent ensemble, et un contrôle AlpaGasus apparié sur le nombre les séparerait.

## 5.2 Études de cas au niveau cellulaire

Nos huit cellules se regroupent de trois manières (Tableau 11 de l'annexe). Deux sont positives, actualités en swahili et sentiment en haoussa, où le taux résiduel de V2 est faible à 0,16 et 0,00. Trois sont négatives, et la plus grande perte porte le plus grand taux résiduel à 0,609, bien que la relation ne soit pas monotone, puisque les actualités en haoussa constituent la plus petite perte et portent le deuxième plus grand taux à 0,406. Trois sont presque dégénérées. Ce regroupement est cohérent avec une association entre le risque résiduel et la perte en aval, mais huit cellules ne la résolvent pas, nous l'utilisons donc pour motiver la conception du banc d'essai plutôt que pour expliquer les deltas. Les évaluations futures devraient faire varier indépendamment le taux de passage des candidats, l'équilibre des étiquettes et la difficulté de la tâche de référence, afin que la contrainte d'audit puisse être séparée de la difficulté de l'apprenant.

## 5.3 Implications pour l'évaluation des sélecteurs

Nous tirons trois implications pratiques de notre replay. Tout d’abord, nous recommandons de rapporter l’audit et les mesures en aval sur des ensembles conservés identiques, car leurs classements peuvent diverger même lorsque la génération est maintenue fixe. Deuxièmement, nous traitons la justesse des étiquettes jugées comme une propriété du comportement de filtrage d'un seul juge plutôt que comme un proxy en aval, puisque notre Spearman au niveau du sélecteur est ρ=0.10 ici et varie de −0.29 à +0.46 selon les graines (§4.4). Troisièmement, nous recommandons de rendre le rejet strict conscient du budget, puisque la section §5.1 révèle que le coût de la porte est concentré là où trop peu de candidats survivent.

Quand nous préférerions encore CoSDA-V2. CoSDA-V2 peut encore être préféré lorsque ses canaux sont des objectifs en eux-mêmes, tels que la fuite retenue de L=0,003 contre 0,006 d'AlpaGasus, le score de raccourci retenu le plus bas à H=0,057, ou la seule exactitude des étiquettes supérieure à 0,90. Ceux-ci décrivent le pool qu'il renvoie, et V2 applique des pénalités graduées plutôt que des contraintes strictes, de sorte qu'il peut toujours retenir un contrevenant. Nos deux variantes diffèrent à la fois dans la notation et le traitement de la porte, le classement EQ par S<sub>i</sub> avec priorité de porte et complément et V2 par S<sup>V2</sup><sub>i</sub> sans porte, mais elles atteignent une diversité similaire et se situent à l'intérieur de l'incertitude bootstrap l'une de l'autre, de sorte qu'aucune différence ne les sépare en aval à cette échelle.

## 6 Travaux connexes

Supervision et sélection de données synthétiques. Les méthodes de sélection de données synthétiques fonctionnent sur des pools produits par la supervision générée par modèle (Wang et al., 2023; Honovich et al., 2023; Wang et al., 2022; Mishra et al., 2022; Bach et al., 2022; Longpre et al., 2023; Taori et al., 2023; Xu et al., 2024), y compris les variantes multilingues (Üstün et al., 2024; Aryabumi et al., 2024). Nous les regroupons selon l'endroit où ils situent l'utilité. Les méthodes de notation des candidats traitent la qualité, la complexité ou la diversité comme des propriétés qui se transfèrent entre apprenants : AlpaGasus classe par la qualité de ChatGPT (Chen et al., 2024), DEITA ajoute la complexité et la diversité (Liu et al., 2024), QuRating apprend un modèle de qualité (Wettig et al., 2024), et des travaux connexes étudient la notation auto-guidée et les petits ensembles sélectionnés (Li et al., 2024; Cao et al., 2024; Zhou et al., 2023). Les méthodes conscientes de la validation définissent plutôt l'utilité par rapport à un modèle cible, comme le fait LESS en sélectionnant en fonction de l'influence de validation (Xia et al., 2024). Notre replay à pools appariés teste si ces deux vues induisent le même ordre sous un budget fixe.

Les juges LLM comme preuve de sélection. Les juges passent à l'échelle à moindre coût entre les groupes de candidats, mais leur fiabilité multilingue varie selon le modèle, la langue et le critère (Tan et al., 2024; Fu and Liu, 2025). Une grande exactitude des étiquettes signifie que l'évaluateur peut associer un candidat à son étiquette prévue, mais pas qu'un petit classifieur apprendra une meilleure frontière à partir de celle-ci. Cette distinction s'accentue lorsqu'un pool conservé contient 64 exemples, de sorte que nous traitons les scores des juges comme des canaux d'audit plutôt que comme une preuve de l'utilité de l'entraînement.

Décalage utilité-qualité. Les études de dynamique d'entraînement et d'élagage montrent que la valeur de l'exemple dépend de l'apprenant et du régime de données (Swayamdipta et al., 2020; Sorscher et al., 2022), c'est pourquoi les méthodes ci-dessus ajoutent des critères ou se conditionnent à un modèle cible. Nous mesurons plutôt le désalignement directement au niveau du sélecteur, en comparant les ordres d'audit et de rang en aval sur des pools conservés identiques.

Diagnostics centrés sur les données et contrôles contrefactuels. Nous adaptons trois familles de diagnostics centrés sur les données à la sélection plutôt qu'à l'entraînement. La cartographie, l'oubli, la sélection par proxy et l'élagage localisent les points d'entraînement utiles ou nuisibles (Swayamdipta et al., 2020; Toneva et al., 2019; Coleman et al., 2020; Paul et al., 2021; Mindermann et al., 2022; Sorscher et al., 2022), les tests contre-factuels demandent si les modèles répondent aux changements pertinents pour la tâche plutôt qu'aux artefacts (Kaushik et al., 2020; Gardner et al., 2020; Ribeiro et al., 2020; Wu et al., 2021), et les travaux sur les raccourcis et la mémorisation expliquent pourquoi les exemples fluides peuvent encore être risqués (Gururangan et al., 2018; Poliak et al., 2018; McCoy et al., 2019; Geirhos et al., 2020; Jia et Liang, 2017; Dodge et al., 2021; Carlini et al., 2021; Lee et al., 2022; Kandpal et al., 2022; Maini et al., 2024). Nous les appliquons à chaque pool conservé avant de demander si les signaux prédisent Macro-F1.

Des benchmarks multilingues à faibles ressources. Notre replay utilise MasakhaNEWS et AfriSenti (Adelani et al., 2023 ; Muhammad et al., 2023), dont les quatre langues sont écrites dans deux écritures, le guèze et le latin, bien que nous n'estimions pas un effet d'écriture. AfroXLMR (Alabi et al., 2022) fournit le modèle de base intra-domaine pour notre vérification de sensibilité de l'apprenant dans la section §4.4.

## 7 Conclusion

Nous avons testé si la qualité jugée prédit l'utilité en aval lorsque les sélecteurs conservent le même nombre d'exemples. Dans notre replay contrôlé, il ne l'a pas fait de manière fiable. CoSDA-V2 a dominé sur plusieurs mesures d'audit, tandis qu'AlpaGasus a obtenu une Macro-F1 plus élevée avec à la fois le modèle de base principal et le réajustement à trois graines. Les classements variaient également selon les graines, les modèles de base et les juges. Les scores d'audit peuvent donc décrire un pool retenu, mais ils ne peuvent pas remplacer l'évaluation en aval dans ce contexte.

Le test de résistance de la barrière a également exposé le risque d'un filtrage trop strict. L'ajout de la porte stricte à un classement fixe a réduit la moyenne Macro-F1 de 0,029 ; presque toutes ces pertes provenaient d'une cellule où seuls 31 des 64 candidats demandés ont survécu. Comme la porte a modifié à la fois la composition du pool et la taille de l'ensemble d'entraînement, ce résultat soutient le filtrage conscient du budget plutôt que d'impliquer un seul canal d'audit.

Nous recommandons donc de rapporter les scores d'audit et les performances en aval pour les mêmes ensembles conservés. Nous publions les enregistrements par candidat, les pools conservés et les scripts afin que cette comparaison puisse être répétée avec d'autres générateurs, tâches et budgets.

## Remerciements

Nous remercions l'Université de technologie de Ho Chi Minh-Ville (HCMUT), VNU-HCM pour le soutien de cette étude.

## Limites

Portée. Notre preuve est une étude de cas contrôlée plutôt qu'un résultat général. Elle couvre huit cellules de tâches-langues en amharique, haoussa, swahili et yoruba, deux tâches de classification, un générateur, un juge principal et deux backbones. La question que nous étudions n’est pas spécifique aux langues africaines à faibles ressources, mais nos preuves le sont, et nous interprétons chaque résultat dans ce cadre.

Nombre de cellules et puissance statistique. Notre replay couvre 8 cellules de tâches-langues. Nous calculons le Spearman au niveau du sélecteur sur 5 sélecteurs dans le replay principal et 7 dans l'extension, et la §4.4 montre que cette statistique est instable entre les graines, allant de −0,29 à +0,46. C'est pourquoi nous le rapportons qualitativement aux côtés des ordres de rang et reposons notre argument sur le Spearman intra-cellule à la place. Nos IC bootstrap sur V2-moins-Naive et AlpaGasus-moins-Naive contiennent tous les deux zéro, donc nous ne prétendons pas qu'un sélecteur bat Naive en aval. La macro-F1 absolue est faible partout et trois cellules sont presque dégénérées. L'inversion persiste lorsque nous les supprimons, bien que la corrélation de rang entre LC et F1 y augmente également (§4.3), donc la restriction joue dans les deux sens. Chaque différence de sélecteur que nous signalons est donc faible en termes absolus, et nous les lisons comme des preuves de rang plutôt que comme des tailles d'effet.

Graines et pipelines. Notre replay principal est une trace déterministe à graine unique, et la preuve multi-graines provient du réajustement des mêmes pools retenus à trois graines sur un matériel différent. Le Macro-F1 par sélecteur se déplace donc de jusqu'à 0,048 par rapport au Tableau 1, suffisamment pour réorganiser les sélecteurs à la graine partagée, c'est pourquoi nous rapportons les deux pipelines séparément plutôt que de les regrouper. Trois graines bornent la variance des graines de manière lâche plutôt que serrée. Chaque replay déterministe à travers 7×8 réglages fins plus l'audit du juge coûte environ une GPU-semaine par graine, et ce coût est ce qui plafonne notre nombre de graines.

Portée de la tâche. Nous couvrons deux tâches de classification. L'étiquetage de séquences, la détection d'intention et d'emplacements, et le résumé automatique nécessitent chacun leur propre validateur contrefactuel (§2), et nous avons choisi d'isoler le cadre de classification avant d'étendre la famille des validateurs. Nous ne faisons aucune déclaration concernant les configurations à ressources élevées ou génératives.

Dépendance au modèle de base. L'écart est conditionné par le modèle de base. Avec XLM-RoBERTa base, le sélecteur le plus performant pour l'audit est le pire en aval, tandis qu'avec AfroXLMR base, le Spearman intra-cellule augmente jusqu'à +0.21 et CoSDA-V2 se rétablit à la deuxième place (§4.4). Nous avons testé deux modèles de base, et une seule graine sur le second, donc nous ne savons pas si le réalignement se poursuit avec des encodeurs plus forts. Notre comparaison à deux modèles de base soulève l'hypothèse que la divergence audit-utilité augmente là où l'apprenant en aval est plus faible sur la langue cible. Le tester nécessite plus de modèles de base et de graines.

Dépendance au générateur. Tous nos candidats proviennent de Qwen2.5-14B-Instruct sous une configuration d'échantillonnage par noyau. Contrairement au modèle de base et au juge, nous n'avons pas varié le générateur, de sorte que notre conclusion est limitée à celui-ci. Un générateur plus puissant ou réglé différemment modifierait la composition du pool lu par chaque sélecteur.

Dépendance au juge. La justesse et la qualité des étiquettes jugées proviennent d'un seul juge multilingue interrogé en anglais avec des descriptions de tâches dans la langue de la tâche. Nos deux juges supplémentaires (§4.4) montrent que la séparation grossière tient sous un juge de la même famille, mais pas sous un juge beaucoup plus petit, et l'ordre fin des LC est instable partout, donc les valeurs spécifiques des LC, et l'identité du meneur des LC, doivent être lues comme des propriétés de ce juge et de l'invite. La découverte de l'écart ne repose pas sur ce canal seul, car les canaux qui n'utilisent pas de champ de juge (D, L, H) donnent également des ordres de classement qui diffèrent de Macro-F1, et le Spearman intra-cellule est calculé à l'intérieur de chaque cellule sur un pool partagé. La cohérence contrefactuelle est assistée par le juge, puisque C<sub>i</sub> met à l'échelle la cote de validité du juge. Nous n'avons pas fait un balayage multi-prompt.

Pas de validation humaine du texte synthétique. Il s'agit de la limitation la plus importante pour une étude sur les langues africaines. Nous avons validé le juge contre des étiquettes de banc d'essai annotées par des humains (§4.4), où il sépare les étiquettes correctes des étiquettes inversées de 36,25 points mais n'est d'accord avec les étiquettes humaines que 68,1 % du temps et est nettement plus faible sur le sentiment. Nous n'avons pas effectué une revue du texte généré par un locuteur natif, donc rien dans cet article ne constitue une preuve de l'adéquation culturelle, dialectale ou orthographique de nos exemples synthétiques. Les canaux automatiques peuvent manquer exactement ces échecs, et un sélecteur qui semble propre sur nos canaux pourrait toujours retenir le texte qu'un locuteur rejetterait.

Détecteurs de fuites et de raccourcis. Nos contrôles de fuite exacts basés sur n-gramme, Shingle-Jaccard et LaBSE ciblent la contamination observable et ne peuvent pas certifier l'absence de mémorisation dans les données d'entraînement du générateur. Le détecteur de raccourcis utilise un inventaire de caractéristiques fixes, et aucun candidat n'atteint τ<sub>H</sub>=0.70 (maximum H est 0.489), donc la porte de raccourci ne se déclenche jamais, bien que H contribue toujours au classement. Tous les sélecteurs lisent les mêmes champs d'audit, mais parce qu'ils pondèrent ces champs différemment, leurs classements peuvent répondre différemment à l'erreur du détecteur.

Étalonnage des pondérations des scores. Nous avons choisi les poids dans S<sub>i</sub> sur une partition de développement Setswana mise de côté pour égaliser les contributions par canal, et nous les fournissons dans configs/default.yaml afin que d'autres puissent les faire varier sans régénérer les candidats. Nous n'avons pas publié la partition d'étalonnage ni son script, donc τ<sub>L</sub> et les poids α doivent être interprétés comme des choix de protocole fixes plutôt qu'une dérivation qu'un lecteur peut reproduire. Un balayage de sensibilité de ± 10% sur τ et α permettrait de quantifier jusqu'où le pool V2 se déplace sous les choix de protocole à proximité. Nous ne l'avons pas exécuté.

Couverture des références. AlpaGasus et DEITA sont des réimplémentations à budget équivalent du critère de sélection de chaque méthode plutôt que des exécutions du code original, toutes lisant l'enregistrement d'audit partagé afin que la comparaison isole la règle de sélection. Nos chiffres caractérisent donc les critères et non les systèmes publiés. Le contrôle U+D ne calcule aucune influence de gradient et est nommé pour ce qu'il calcule. Nous implémentons en outre LESS lui-même (§4.4), sur une graine et une boucle d'entraînement qui n'est pas celle du replay principal, de sorte que ses valeurs absolues ne sont pas comparables au tableau 1.

Portée de l'ablation. §5.1 mesure ce que la barrière stricte de l'audit coûte à un sélecteur fort, sur huit cellules à trois graines. Il ne s'agit pas d'une décomposition causale propre de CoSDA-V2, qui n'applique aucune porte du tout, et dans les deux cellules sous-remplies, il fait varier la taille de l'ensemble d'entraînement parallèlement à la règle de sélection, de sorte que le filtrage et le volume de données sont confondus exactement là où l'effet est le plus important. Il n'établit pas quel canal à l'intérieur de la porte effectue l'élagage, et il ne teste pas la réparation tenant compte du budget qu'il suggère. Les interprétations de la diversité et de la résolution des juges restent fondées sur les traces plutôt que sur des mécanismes d'ablation, bien que cette dernière dispose désormais d'un contrôle de sensibilité multi-juges.

## Considérations éthiques

La donnée synthétique pour les communautés à ressources limitées peut atténuer la pression d'annotation, mais elle peut aussi fausser le contexte culturel, normaliser un usage incorrect de la langue, ou révéler des informations privées provenant de générateurs entraînés sur le web (Bender et al., 2021; Carlini et al., 2021). Nous avons conçu CoSDA pour exposer un sous-ensemble limité de ces risques avant la sélection, en enregistrant la provenance, en vérifiant les fuites à trois niveaux, et en mesurant la cohérence contre-factuelle avant qu'un exemple n'entre dans un pool retenu. Ces canaux automatiques n'évaluent pas l'adéquation culturelle ou dialectale, ce qui nécessite encore un examen par les locuteurs de la langue cible.

Notre replay utilise MasakhaNEWS (Adelani et al., 2023) et AfriSenti (Muhammad et al., 2023), dont les métadonnées de licence sont incohérentes en interne : la carte MasakhaNEWS déclare afl-3.0 alors que son texte indique CC 4.0 Non-Commercial, et la carte AfriSenti déclare cc-by-nc-sa-2.0 alors que son texte indique CC BY 4.0. Les deux corpus contiennent également du texte de tiers, des corps d'articles BBC et VOA dans MasakhaNEWS et du texte de tweet dans AfriSenti. Comme nous n'avons pas établi que ces licences couvrent la redistribution de chaque texte sous-jacent, nous retenons le texte source et fournissons à la place des identifiants d'enregistrement et des empreintes. Chaque enregistrement publié comporte son identifiant de jeu de données source, la provenance de ses graines et un champ générateur, de sorte que le texte généré est marqué comme généré. Toute personne qui identifie du contenu qu'elle n'a pas consenti à publier peut demander sa suppression via le suivi des problèmes du référentiel d'artefacts. La pratique dans ce domaine recommande d’accompagner les déclarations de données et les fiches de données (Bender et Friedman, 2018; Gebru et al., 2021), ce que nous considérons comme la prochaine étape appropriée pour cette publication.

Nous rapportons des mesures d'audit automatiques plutôt qu'une étude d'annotation humaine, de sorte que nous ne revendiquons aucune plausibilité culturelle validée par l'homme. Nous avons validé notre juge contre des étiquettes de banc d'essai annotées par des humains (§4.4) et avons constaté qu'il sépare les étiquettes correctes des étiquettes inversées tout en ne concordant avec les étiquettes humaines que 68,1 % du temps, et de manière moins fiable sur le sentiment que sur le sujet de l'actualité. Aucun locuteur natif n'a examiné le texte généré lui-même. Les lecteurs devraient donc traiter chaque chiffre de qualité d'audit ici comme une mesure de machine, et quiconque déploie des exemples sélectionnés devrait ajouter une revue de la communauté par des locuteurs de la langue cible, en particulier pour les nouvelles politiques et les données de sentiment.

## Notes

* Code, enregistrements d'audit, pools conservés et registre des affirmations : https://github.com/lexuanbach/CoSDA.

† Contribution égale.

‡ Auteur correspondant.

1 Fiches de jeux de données consultées le 2026-08-23: https://huggingface.co/datasets/masakhane/masakhanews et https://huggingface.co/datasets/masakhane/afrisenti.

## Références

Marah Abdin, Jyoti Aneja, Hany Awadalla, Ahmed Awadallah, Ammar Ahmad Awan, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Jianmin Bao, Harkirat Behl, Alon Benhaim, Misha Bilenko, Johan Bjorck, Sébastien Bubeck, Martin Cai, Qin Cai, Vishrav Chaudhary, Dong Chen, Dongdong Chen, Weizhu Chen, Yen-Chun Chen, Yi-Ling Chen, Hao Cheng, Parul Chopra, Xiyang Dai, Matthew Dixon, Ronen Eldan, Victor Fragoso, Jianfeng Gao, Mei Gao, Min Gao, Amit Garg, Allie Del Giorno, Abhishek Goswami, Suriya Gunasekar, Emman Haider, Junheng Hao, Russell J. Hewett, Wenxiang Hu, Jamie Huynh, Dan Iter, Sam Ade Jacobs, Mojan Javaheripi, Xin Jin, Nikos Karampatziakis, Piero Kauffmann, Mahoud Khademi, Dongwoo Kim, Young Jin Kim, Lev Kurilenko, James R. Lee, Yin Tat Lee, Yuanzhi Li, Yunsheng Li, Chen Liang, Lars Liden, Xihui Lin, Zeqi Lin, Ce Liu, Liyuan Liu, Mengchen Liu, Weishung Liu, Xiaodong Liu, Chong Luo, Piyush Madan, Ali Mahmoudzadeh, David Majercak, Matt Mazzola, Caio César Teodoro Mendes, Arindam Mitra, Hardik Modi, Anh Nguyen, Brandon Norick, Barun Patra, Daniel Perez-Becker, Thomas Portet, Reid Pryzant, Heyang Qin, Marko Radmilac, Liliang Ren, Gustavo de Rosa, Corby Rosset, Sambudha Roy, Olatunji Ruwase, Olli Saarikivi, Amin Saied, Adil Salim, Michael Santacroce, Shital Shah, Ning Shang, Hiteshi Sharma, Yelong Shen, Swadheen Shukla, Xia Song, Masahiro Tanaka, Andrea Tupini, Praneetha Vaddamanu, Chunyu Wang, Guanhua Wang, Lijuan Wang, Shuohang Wang, Xin Wang, Yu Wang, Rachel Ward, Wen Wen, Philipp Witte, Haiping Wu, Xiaoxia Wu, Michael Wyatt, Bin Xiao, Can Xu, Jiahang Xu, Weijian Xu, Jilong Xue, Sonali Yadav, Fan Yang, Jianwei Yang, Yifan Yang, Ziyi Yang, Donghan Yu, Lu Yuan, Chenruidong Zhang, Cyril Zhang, Jianwen Zhang, Li Lyna Zhang, Yi Zhang, Yue Zhang, Yunan Zhang, and Xiren Zhou. 2024. Phi-3 technical report: A highly capable language model locally on your phone. Preprint, arXiv:2404.14219.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Viraat Aryabumi, John Dang, Dwarak Talupuru, Saurabh Dash, David Cairuz, Hangyu Lin, Bharat Venkitesh, Madeline Smith, Jon Ander Campos, Yi Chern Tan, Kelly Marchisio, Max Bartolo, Sebastian Ruder, Acyr Locatelli, Julia Kreutzer, Nick Frosst, Aidan Gomez, Phil Blunsom, Marzieh Fadaee, Ahmet Üstün, and Sara Hooker. 2024. Aya 23: Open weight releases to further multilingual progress. Preprint, arXiv:2405.15032.

Stephen H. Bach, Victor Sanh, Zheng-Xin Yong, Albert Webson, Colin Raffel, Nihal V. Nayak, Abheesht Sharma, Taewoon Kim, M Saiful Bari, Thibault Fevry, Zaid Alyafeai, Manan Dey, Andrea Santilli, Zhiqing Sun, Srulik Ben-David, Canwen Xu, Gunjan Chhablani, Han Wang, Jason Alan Fries, Maged S. Al-shaibani, Shanya Sharma, Urmish Thakker, Khalid Almubarak, Xiangru Tang, Dragomir Radev, Mike Tian-Jian Jiang, and Alexander M. Rush. 2022. PromptSource: An integrated development environment and repository for natural language prompts. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 93–104, Dublin, Ireland. Association for Computational Linguistics.

Emily M. Bender and Batya Friedman. 2018. Data statements for natural language processing: Toward mitigating system bias and enabling better science. Transactions of the Association for Computational Linguistics, 6:587–604.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, pages 610–623. Association for Computing Machinery.

Andrei Z. Broder. 1997. On the resemblance and containment of documents. In Proceedings. Compression and Complexity of Sequences 1997, pages 21–29. IEEE Computer Society.

Yihan Cao, Yanbin Kang, Chi Wang, and Lichao Sun. 2024. Instruction mining: Instruction data selection for tuning large language models. In Proceedings of the First Conference on Language Modeling.

Nicholas Carlini, Florian Tramer, Eric Wallace, Matthew Jagielski, Ariel Herbert-Voss, Katherine Lee, Adam Roberts, Tom Brown, Dawn Song, Ulfar Erlingsson, Alina Oprea, and Colin Raffel. 2021. Extracting training data from large language models. In 30th USENIX Security Symposium (USENIX Security 21), pages 2633–2650. USENIX Association.

Lichang Chen, Shiyang Li, Jun Yan, Hai Wang, Kalpa Gunaratna, Vikas Yadav, Zheng Tang, Vijay Srinivasan, Tianyi Zhou, Heng Huang, and Hongxia Jin. 2024. AlpaGasus: Training a better Alpaca with fewer data. In Proceedings of the 12th International Conference on Learning Representations.

Cody Coleman, Christopher Yeh, Stephen Mussmann, Baharan Mirzasoleiman, Peter Bailis, Percy Liang, Jure Leskovec, and Matei Zaharia. 2020. Selection via proxy: Efficient data selection for deep learning. In Proceedings of the 8th International Conference on Learning Representations.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jesse Dodge, Maarten Sap, Ana Marasović, William Agnew, Gabriel Ilharco, Dirk Groeneveld, Margaret Mitchell, and Matt Gardner. 2021. Documenting large webtext corpora: A case study on the colossal clean crawled corpus. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1286–1305, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Languageagnostic BERT sentence embedding. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 878–891, Dublin, Ireland. Association for Computational Linguistics.

Xiyan Fu and Wei Liu. 2025. How reliable is multilingual LLM-as-a-judge? In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 11040–11053, Suzhou, China. Association for Computational Linguistics.

Matt Gardner, Yoav Artzi, Victoria Basmov, Jonathan Berant, Ben Bogin, Sihao Chen, Pradeep Dasigi, Dheeru Dua, Yanai Elazar, Ananth Gottumukkala, Nitish Gupta, Hannaneh Hajishirzi, Gabriel Ilharco, Daniel Khashabi, Kevin Lin, Jiangming Liu, Nelson F. Liu, Phoebe Mulcaire, Qiang Ning, Sameer Singh, Noah A. Smith, Sanjay Subramanian, Reut Tsarfaty, Eric Wallace, Ally Zhang, and Ben Zhou. 2020. Evaluating models' local decision boundaries via contrast sets. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1307–1323, Online. Association for Computational Linguistics.

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daumé III, and Kate Crawford. 2021. Datasheets for datasets. Communications of the ACM, 64(12):86–92.

Robert Geirhos, Jørn-Henrik Jacobsen, Claudio Michaelis, Richard Zemel, Wieland Brendel, Matthias Bethge, and Felix A. Wichmann. 2020. Shortcut learning in deep neural networks. Nature Machine Intelligence, 2(11):665–673.

Suchin Gururangan, Swabha Swayamdipta, Omer Levy, Roy Schwartz, Samuel R. Bowman, and Noah A. Smith. 2018. Annotation artifacts in natural language inference data. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 107–112, New Orleans, Louisiana. Association for Computational Linguistics.

Or Honovich, Thomas Scialom, Omer Levy, and Timo Schick. 2023. Unnatural instructions: Tuning language models with (almost) no human labor. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14409–14428, Toronto, Canada. Association for Computational Linguistics.

Robin Jia and Percy Liang. 2017. Adversarial examples for evaluating reading comprehension systems. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2021–2031, Copenhagen, Denmark. Association for Computational Linguistics.

Nikhil Kandpal, Eric Wallace, and Colin Raffel. 2022. Deduplicating training data mitigates privacy risks in language models. In Proceedings of the 39th International Conference on Machine Learning, volume 162 of Proceedings of Machine Learning Research, pages 10697–10707. PMLR.

Divyansh Kaushik, Eduard Hovy, and Zachary C. Lipton. 2020. Learning the difference that makes a difference with counterfactually-augmented data. In Proceedings of the 8th International Conference on Learning Representations.

Katherine Lee, Daphne Ippolito, Andrew Nystrom, Chiyuan Zhang, Douglas Eck, Chris Callison-Burch, and Nicholas Carlini. 2022. Deduplicating training data makes language models better. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8424–8445, Dublin, Ireland. Association for Computational Linguistics.

Ming Li, Yong Zhang, Zhitao Li, Jiuhai Chen, Lichang Chen, Ning Cheng, Jianzong Wang, Tianyi Zhou, and Jing Xiao. 2024. From quantity to quality: Boosting LLM performance with self-guided data selection for instruction tuning. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 7602–7635, Mexico City, Mexico. Association for Computational Linguistics.

Wei Liu, Weihao Zeng, Keqing He, Yong Jiang, and Junxian He. 2024. What makes good data for alignment? a comprehensive study of automatic data selection in instruction tuning. In Proceedings of the 12th International Conference on Learning Representations.

Shayne Longpre, Le Hou, Tu Vu, Albert Webson, Hyung Won Chung, Yi Tay, Denny Zhou, Quoc V. Le, Barret Zoph, Jason Wei, and Adam Roberts. 2023. The Flan collection: Designing data and methods for effective instruction tuning. In Proceedings of the 40th International Conference on Machine Learning, volume 202 of Proceedings of Machine Learning Research, pages 22631–22648. PMLR.

Pratyush Maini, Skyler Seto, Richard Bai, David Grangier, Yizhe Zhang, and Navdeep Jaitly. 2024. Rephrasing the web: A recipe for compute and dataefficient language modeling. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14044–14072, Bangkok, Thailand. Association for Computational Linguistics.

R. Thomas McCoy, Ellie Pavlick, and Tal Linzen. 2019. Right for the wrong reasons: Diagnosing syntactic heuristics in natural language inference. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3428–3448, Florence, Italy. Association for Computational Linguistics.

Sören Mindermann, Jan M. Brauner, Muhammed T. Razzak, Mrinank Sharma, Andreas Kirsch, Winnie Xu, Benedikt Höltgen, Aidan N. Gomez, Adrien Morisot, Sebastian Farquhar, and Yarin Gal. 2022. Prioritized training on points that are learnable, worth learning, and not yet learnt. In Proceedings of the 39th International Conference on Machine Learning, volume 162 of Proceedings of Machine Learning Research, pages 15630–15649. PMLR.

Swaroop Mishra, Daniel Khashabi, Chitta Baral, and Hannaneh Hajishirzi. 2022. Cross-task generalization via natural language crowdsourcing instructions. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3470–3487, Dublin, Ireland. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. SemEval-2023 task 12: Sentiment analysis for African languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 2319–2337, Toronto, Canada. Association for Computational Linguistics.

Mansheej Paul, Surya Ganguli, and Gintare Karolina Dziugaite. 2021. Deep learning on a data diet: Finding important examples early in training. In Advances in Neural Information Processing Systems, volume 34, pages 20596–20607.

Adam Poliak, Jason Naradowsky, Aparajita Haldar, Rachel Rudinger, and Benjamin Van Durme. 2018. Hypothesis only baselines in natural language inference. In Proceedings of the Seventh Joint Conference on Lexical and Computational Semantics, pages 180–191, New Orleans, Louisiana. Association for Computational Linguistics.

Qwen Team. 2024. Qwen2.5 technical report. Preprint, arXiv:2412.15115.

Marco Tulio Ribeiro, Tongshuang Wu, Carlos Guestrin, and Sameer Singh. 2020. Beyond accuracy: Behavioral testing of NLP models with CheckList. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4902–4912, Online. Association for Computational Linguistics.

Ben Sorscher, Robert Geirhos, Shashank Shekhar, Surya Ganguli, and Ari Morcos. 2022. Beyond neural scaling laws: Beating power law scaling via data pruning. In Advances in Neural Information Processing Systems, volume 35, pages 19523–19536.

Swabha Swayamdipta, Roy Schwartz, Nicholas Lourie, Yizhong Wang, Hannaneh Hajishirzi, Noah A. Smith, and Yejin Choi. 2020. Dataset cartography: Mapping and diagnosing datasets with training dynamics. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 9275–9293, Online. Association for Computational Linguistics.

Zhen Tan, Dawei Li, Song Wang, Alimohammad Beigi, Bohan Jiang, Amrita Bhattacharjee, Mansooreh Karami, Jundong Li, Lu Cheng, and Huan Liu. 2024. Large language models for data annotation and synthesis: A survey. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 930–957, Miami, Florida, USA. Association for Computational Linguistics.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford Alpaca: An instruction-following LLaMA model. GitHub repository.

Mariya Toneva, Alessandro Sordoni, Rémi Tachet des Combes, Adam Trischler, Yoshua Bengio, and Geoffrey J. Gordon. 2019. An empirical study of example forgetting during deep neural network learning. In Proceedings of the 7th International Conference on Learning Representations.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939, Bangkok, Thailand. Association for Computational Linguistics.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484–13508, Toronto, Canada. Association for Computational Linguistics.

Yizhong Wang, Swaroop Mishra, Pegah Alipoormolabashi, Yeganeh Kordi, Amirreza Mirzaei, Atharva Naik, Arjun Ashok, Arut Selvan Dhanasekaran, Anjana Arunkumar, David Stap, Eshaan Pathak, Giannis Karamanolakis, Haizhi Lai, Ishan Purohit, Ishani Mondal, Jacob Anderson, Kirby Kuznia, Krima Doshi, Kuntal Kumar Pal, Maitreya Patel, Mehrad Moradshahi, Mihir Parmar, Mirali Purohit, Neeraj Varshney, Phani Rohitha Kaza, Pulkit Verma, Ravsehaj Singh Puri, Rushang Karia, Savan Doshi, Shailaja Keyur Sampat, Siddhartha Mishra, Sujan Reddy A, Sumanta Patro, Tanay Dixit, and Xudong Shen. 2022. Super-NaturalInstructions: Generalization via declarative instructions on 1600+ NLP tasks. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 5085–5109, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Alexander Wettig, Aatmik Gupta, Saumya Malik, and Danqi Chen. 2024. QuRating: Selecting high-quality data for training language models. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 52915–52971. PMLR.

Tongshuang Wu, Marco Tulio Ribeiro, Jeffrey Heer, and Daniel Weld. 2021. Polyjuice: Generating counterfactuals for explaining, evaluating, and improving models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6707–6723, Online. Association for Computational Linguistics.

Mengzhou Xia, Sadhika Malladi, Suchin Gururangan, Sanjeev Arora, and Danqi Chen. 2024. LESS: Selecting influential data for targeted instruction tuning. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 54104–54132. PMLR.

Can Xu, Qingfeng Sun, Kai Zheng, Xiubo Geng, Pu Zhao, Jiazhan Feng, Chongyang Tao, Qingwei Lin, and Daxin Jiang. 2024. WizardLM: Empowering large pre-trained language models to follow complex instructions. In Proceedings of the 12th International Conference on Learning Representations.

Chunting Zhou, Pengfei Liu, Puxin Xu, Srini Iyer, Jiao Sun, Yuning Mao, Xuezhe Ma, Avia Efrat, Ping Yu, Lili Yu, Susan Zhang, Gargi Ghosh, Mike Lewis, Luke Zettlemoyer, and Omer Levy. 2023. LIMA: Less is more for alignment. In Advances in Neural Information Processing Systems, volume 36, pages 55006–55021.

## Une liste de contrôle de reproductibilité

Comment lire l'annexe. Nous organisons l'annexe comme une trace de la preuve à l'affirmation. Cette section nomme les artefacts sources et le contrat de replay. L'annexe B décrit les invites et les champs de vérification qui créent les dossiers par candidat. L'annexe C donne les tables de détails complètes et le graphique de l'annexe. L'article principal rapporte les résumés portant les affirmations, et l'annexe expose les lignes et les artefacts derrière eux.

Sorties de replay canoniques. Le replay principal est une table unique par cellule indexée par tâche, langue et sélecteur. Chaque ligne enregistre la taille de l'ensemble retenu, la justesse des étiquettes jugées, la qualité jugée, la cohérence contre-factuelle C, le score de fuite L, le score de raccourci H, le taux de rejet strict, et le Macro-F1 en aval du chemin de classification déterministe de Hugging Face. Ce tableau remplit les tableaux et les figures du replay principal. Le replay étendu du §4.4 ajoute les fichiers de résultats séparés listés dans le README de l'artéfact, et les statistiques par candidat que nous rapportons, à savoir la colonne de diversité du Tableau 10 et les taux de réussite C<sub>i</sub> du §2, sont recalculées à partir des enregistrements d'audit publiés sous runs/select1_seed13/. Les agrégats (moyennes au niveau du sélecteur, corrélations de Spearman, IC bootstrap, statistiques d'exclusion d'une cellule et de sous-ensemble non dégénéré) sont des fonctions déterministes de ces fichiers, et non des expériences séparées.

Chemins d'accès aux artefacts autoritaires. Le fichier README.md de l'artefact répertorie les fichiers traités comme faisant autorité, et results/main_replay/claim_ledger.csv associe les canaux d'audit, les moyennes de replay étendu, les moyennes AfroXLMR et les valeurs d'ablation à leur fichier source et à leur calcul.

Artefacts publiés. Nous publions quatre groupes d'artefacts. Le manifeste du jeu de données couvre l'identifiant du jeu de données, les chemins des partitions, les tailles des partitions et les comptes d'étiquettes pour MasakhaNEWS et AfriSenti. Le groupe de candidats contient les exemples générés et leurs enregistrements d'audit par candidat, à savoir les composants d'utilité, les composants de fuite, les caractéristiques de raccourci, la diversité, la cohérence contre-factuelle, la justesse de l'étiquette jugée, la qualité jugée, et la décision de rejet strict. Le groupe de replay contient la table par cellule décrite ci-dessus pour tous les sélecteurs plus la référence de référence seulement. Le groupe de scripts télécharge les données, génère les candidats, évalue les canaux d'audit, applique chaque sélecteur, effectue le réglage fin du classifieur en aval et émet la table de replay. Les enregistrements d'audit par candidat et les sept pools retenus par sélecteur pour les huit cellules sont fournis sous runs/select1_seed13/. Le replay étendu du §4.4 est livré en tant que groupe de résultats séparé avec ses propres scripts d'exécution et JSON par exécution, tenu à l'écart du replay principal car il a été ajusté sur un matériel différent. La version sépare les enregistrements d'audit au niveau du candidat des résumés des ensembles sélectionnés afin qu'un lecteur puisse recalculer un sélecteur sans faire confiance aux tables agrégées.

Registre des affirmations. Le registre d'affirmations publié (results/main_replay/claim_ledger.csv) met en correspondance les canaux d'audit, les moyennes de replay étendu, les moyennes AfroXLMR et les valeurs d'ablation avec le fichier de résultats et le calcul qui produit chacun, et scripts/make_claim_ledger.py le régénère. Une seule commande, reproduce.sh, recalcule les agrégats de l'extended-replay et les statistiques du main-replay de la §4.3 à partir des résultats validés par exécution en utilisant uniquement la bibliothèque standard Python, et les fichiers publiés ANALYSIS_OUTPUT.txt et judge_agreement_output.txt sont les sorties de référence à comparer.

Hyperparamètres par défaut. Pour les canaux d'audit, α<sub>U</sub> =1.0, α<sub>C</sub>=0.75, α<sub>D</sub>=0.50, α<sub>L</sub>=1.0, et α<sub>H</sub>=0.75; les seuils de rejet dur sont τ<sub>L</sub>=0.15, τ<sub>C</sub>=0.60, et τ<sub>H</sub>=0.70. Ces valeurs ont été fixées avant le replay et réutilisées inchangées dans toutes les huit cellules langue-tâche. Le réglage fin en aval utilise le chemin de classification déterministe Hugging Face (cosda/hf_training.py): 3 époques, taille de lot 16, taux d'apprentissage 2×10<sup>−5</sup>, longueur maximale 256, rapport d'échauffement 0,1, évaluation sur dev de chaque époque et restauration du meilleur point de contrôle dev Macro-F1. La graine du replay principal est 13 et le budget de référence est b=64 avec multiplicateur synthétique m=3.

Calibration des seuils et des poids. Les seuils et les poids sont des choix de protocole fixés avant le replay (voir la fin du §2) : τ<sub>L</sub>=0,15 borne le risque de fuite composite L<sub>i</sub> plutôt qu'un cosinus brut, τ<sub>H</sub>=0,70 borne le score de raccourci H<sub>i</sub>, τ<sub>C</sub>=0,60 contrôle C<sub>i</sub> ∈ [0, 1], et les poids de score (α<sub>U</sub>, α<sub>C</sub>, α<sub>D</sub>, α<sub>L</sub>, α<sub>H</sub>) égalisent les contributions par canal dans [0, 1] sur une partition Setswana mise de côté que nous ne diffusons pas. Les quatre groupes sont identiques dans les huit cellules signalées et restent fixes tout au long du replay.

Protocole de replay étendu. L’extension réutilise littéralement les pools conservés de la graine 13, de sorte que les canaux d’audit restent inchangés et que seul l’ajustement en aval est recalculé: graines 13/21/42 avec la base XLM-RoBERTa et graine 13 avec la base AfroXLMR (Alabi et al., 2022) (Davlan/afro-xlmr-base), même chemin d’entraînement déterministe et mêmes hyperparamètres. Les deux juges supplémentaires sont Qwen2.5-14B-Instruct et Phi-3.5-mini-instruct (Abdin et al., 2024), exécutés avec la même invite de jugement que le juge principal.

Assistance par IA. Au-delà des modèles de langage qui sont l’objet d’étude dans cet article (§2, §3), nous avons utilisé des assistants d’IA de deux manières : l’assistance au code lors de l’implémentation, et le polissage du langage lors de la préparation du manuscrit. Chaque chiffre rapporté a été recalculé à partir des fichiers de résultats publiés, et les auteurs assument l'entière responsabilité de toutes les allégations et interprétations.

Expériences différées. L'examen par des locuteurs natifs du texte généré, le remplacement du générateur, les balayages de juges à plusieurs invites, les balayages budgétaires, la décomposition par canal de la porte à rejet strict, la réparation à rejet strict sensible au budget proposée au §5.1 et les extensions de tâches au NER, au remplissage d'intention/emplacement et au résumé automatique ne sont pas revendiqués comme résultats aboutis dans cet article.

## B Invites et protocole d'audit

Objectif. Nous utilisons le protocole d'invite et d'audit pour rendre les exemples synthétiques inspectables avant la sélection. Le générateur crée des exemples candidats et des éditions contrefactuelles, et l'enregistrement d'audit stocke ensuite à la fois les champs de qualité destinés aux juges et les champs de diagnostic non destinés aux juges. Le classifieur en aval ne voit jamais directement les champs d'audit. Il ne voit que les exemples synthétiques retenus choisis par chaque sélecteur.

Gabarit d'invite de génération. Le prompt de génération fixe la tâche, la langue, le schéma d'étiquetage, les exemples de départ, et le format de sortie, et inclut la clause de comportement interdit. Le gabarit tel que fourni dans cosda/generation.py est reproduit ci-dessous. Le hachage de l'invite stocké dans chaque enregistrement candidat est utilisé pour la traçabilité, et non comme une caractéristique de modélisation.

p17-01.png

Modèle d'édition contre-factuel. Pour chaque candidat x<sub>i</sub>, le générateur reçoit x<sub>i</sub> et produit x′i en modifiant une variable pertinente pour la classification, telle que l'indice de sujet ou de sentiment, tout en préservant la langue, le registre et autant que possible le contenu non étiqueté. L'étiquette inversée attendue est stockée avec la paire contrefactuelle et utilisée par le score de cohérence contrefactuelle. Une paire est donc évaluée comme une vérification de la qualité des données: le candidat doit être fluide et étiqueté correctement, et la modification appariée doit déplacer l'étiquette dans la direction attendue.

Champs d'audit automatiques. Le replay enregistre l'exactitude jugée de l'étiquette, la qualité jugée, la cohérence contrefactuelle (C), le score de fuite (L), le score de raccourci (H), le statut de rejet strict et l'appartenance à l'ensemble sélectionné pour chaque référence de l'ensemble conservé. Ces champs soutiennent les Tableaux 1 et 10. Ce sont des signaux d'audit automatiques, pas des résultats d'annotation humaine.

Champs d'appartenance des sélecteurs. Chaque sélecteur reçoit le même pool de candidats au sein d'une cellule tâche-langue. Nous publions un fichier de pool conservé par sélecteur à côté de l'enregistrement d'audit, couvrant les sept sélecteurs, plutôt que d'enregistrer l'appartenance en tant que champ dans chaque candidat. Cette conception de pool partagé est la raison pour laquelle les tableaux de l'annexe peuvent comparer la qualité d'audit et le Macro-F1 en aval sans confondre le résultat avec différentes générations.

Interprétation du rejet strict. L'interprétation de la colonne de rejet ferme, une décision d'audit sur l'ensemble retenu de chaque sélecteur plutôt qu'une étiquette de vérité terrain, est décrite dans la section 2. Les résultats en aval séparent cette propriété de pool conservé de Macro-F1.

Exemples qualitatifs. Le tableau 7 présente quatre candidats tirés des dossiers de vérification par candidat, illustrant un candidat retenu, un candidat rejeté pour cohérence contrefactuelle, un candidat rejeté pour fuite, et le score de raccourci le plus élevé dans le replay, que la porte ne rejette pas. Les candidats sont présentés avec une brève description du déclencheur, et non le texte brut, car le texte en quatre langues africaines est difficile à lire au fil du texte. La version publiée inclut l'enregistrement d'audit complet pour chaque candidat, y compris le texte brut, l'édition contre-factuelle du générateur, les scores par canal, et la raison du rejet absolu.

Validation humaine future. Nous n'avons pas effectué de validation par des locuteurs. Une étude future devrait demander à des locuteurs L1 ou L2 forts de juger de l’exactitude de l’étiquette, de la fluidité, de la plausibilité culturelle, de la suspicion de fuite et de la validité contrefactuelle.

## C Tableaux et graphiques détaillés

Cette annexe contient les preuves détaillées derrière les résultats du corps principal compact. Les chiffres et les graphiques de cette section proviennent du tableau de replay par cellule décrit à l'annexe A, à l'exception de la colonne de diversité et des résultats d'AfroXLMR, qui sont recalculés à partir des enregistrements d'audit publiés et des fichiers de replay étendu. Nous incluons ces tableaux afin que les lecteurs puissent retracer les principaux résultats d'audit, en aval et par cellule jusqu'au même replay de 8 cellules.

## Composition du banc d'essai

Le replay achevé est délibérément étroit : deux jeux de données de classification et quatre langues. Cette portée maintient la validation contrefactuelle spécifique à la tâche et évite de mélanger les preuves de classification terminées avec les extensions planifiées.

p18-01.png

Tableau 7 : Quatre candidats : conservés, rejetés par cohérence contrefactuelle, rejetés par fuite et le score de raccourci le plus élevé dans le replay. Les valeurs sont tirées des enregistrements d'audit publiés.

p18-02.png

Tableau 8 : Notre évaluation complète à 8 cellules, avec Macro-F1 comme métrique dans chaque cellule. Les contextes plus larges de NER, d'intention et de résumé automatique nécessitent des validateurs au-delà de notre protocole de classification.

## Tableau aval complet avec données de référence uniquement

Le tableau 9 présente la vue en aval utilisée pour calculer les affirmations globales de Macro-F1. La ligne de référence « données » seulement est un point de référence pour l'ajustement fin à faibles ressources sans exemples synthétiques. Elle n'est pas incluse dans les calculs de Spearman audit-vs-downstream car elle n'a pas de pool synthétique retenu à auditer.

## Tableau d'audit complet par sélecteur

Le tableau 10 donne la vue d'audit complète sur des exemples synthétiques sélectionnés. Notre texte principal se concentre sur les canaux LC, Q, hard-reject, C et H car ceux-ci sont les plus directement liés à l'écart entre la qualité et l'utilité de l'audit, et le tableau complet ajoute le canal de fuite L, où toutes les moyennes sont petites mais les différences de sélecteurs restent visibles.

p18-03.png

Tableau 9 : Replay complet de 8 cellules incluant la référence Gold uniquement, avec les victoires et ∆ mesurés par rapport à Naive. CoSDA-V2 se situe près de Naive sur la moyenne, et §4.3 place cette différence dans l'incertitude au niveau de la cellule.

p18-04.png

Tableau 10 : Qualité complète de jugement et d'audit des données synthétiques sélectionnées, y compris la colonne de fuite L omise du corps principal. Chaque sélecteur conscient de la qualité surpasse Naive sur LC, Q, C et le rejet strict.

La colonne de diversité nécessite une explication. C'est la moyenne par candidat D<sub>i</sub> sur le pool conservé de 64 exemples de chaque sélecteur, que nous calculons en joignant les enregistrements d'audit par candidat avec le JSONL sélectionné de ce sélecteur. Cette colonne pèse contre la préservation de la variété comme source de l'avance d'AlpaGasus en aval dans le §5, puisque AlpaGasus a un score D=0,590, inférieur à toutes les variantes CoSDA, tandis que DEITA, qui pondère explicitement la diversité, enregistre le D le plus élevé à 0,649 et finit toujours dernier en aval.

## Macro-F1 par cellule (replay principal)

Le tableau 11 donne la vue par cellule en aval du §4.3, pour les cinq sélecteurs du replay principal avec le delta de chaque sélecteur par rapport au naïf.

## Détail du replay étendu

Cette sous-section contient les preuves au niveau des lignes derrière le §4.4. Il est calculé sur les mêmes pools conservés seed-13 que le replay principal, de sorte que les colonnes d'audit restent inchangées et que seul l'ajustement en aval est recalculé. Les gains d'AfroXLMR indiqués dans le Tableau 12 sont des différences par rapport à l'ajustement XLM-R graine-13 propre à ce pipeline, que le fichier ANALYSIS_OUTPUT.txt publié imprime, et non par rapport à la colonne XLM-R du replay principal du Tableau 11 ; la section §3 donne l'ampleur de cette différence de pipeline.

## Exclusion cellule par cellule et deltas par cellule

Le tableau 13 et la figure 5 appuient le paragraphe 4.3. Notre moyenne V2-moins-Naive à huit cellules de −0,004 est construite à partir d'effets de cellules de signe opposé, et la suppression du sentiment haoussa, la seule grande cellule positive, la déplace à −0,034. Nous incluons cette vue car une moyenne à huit cellules peut être dominée par une cellule sans que cela soit visible dans l'agrégat. En se limitant plutôt aux cinq cellules qui ne sont pas quasi-dégénérées, on obtient des moyennes de sélecteur de 0.226 pour AlpaGasus, 0.163 pour CoSDA-V2, 0.156 pour naive, 0.114 pour CoSDA-EQ, 0.103 pour DEITA, et 0.087 pour Gold-only.

p19-01.png

Tableau 11 : Macro-F1 par cellule dans le replay principal (graine 13, XLM-R). AG est AlpaGasus ; EQ et V2 sont les variantes de CoSDA ; ∆ est V2 moins naïf. La référence Gold-only se trouve dans le Tableau 9 de l'Appendice.

p19-02.png

Figure 4: Audit LC par rapport à la moyenne Macro-F1 pour les sept sélecteurs. XLM-R ne montre aucune tendance à la hausse, tandis qu'AfroXLMR augmente la Macro-F1 de chaque sélecteur et augmente l'alignement entre les deux classements.

## Rangs de Spearman intra-cellule

La figure 2 dans le corps principal est la présentation canonique de notre statistique primaire, avec quatre cellules positives, quatre négatives, une moyenne de +0,04 et une médiane de 0,00. Ses valeurs proviennent du CSV du replay principal nommé dans le README de l'artefact, et la §4.4 recalcule la statistique sur sept sélecteurs dans le pipeline étendu, où la valeur graine-13 est +0,006 plutôt que +0,04.

p19-03.png

Figure 5 : Delta de Macro-F1 par cellule de CoSDA-V2 contre naive. Chaque barre représente une cellule tâche-langue, et les valeurs positives signifient que CoSDA-V2 gagne.

p19-04.png

Tableau 12 : Macro-F1 par cellule avec le modèle de base AfroXLMR (Alabi et al., 2022) à la graine 13, sur les mêmes pools conservés. Chaque sélecteur gagne par rapport à l'ajustement XLM-R de la graine 13 propre au pipeline étendu, de +0,118 pour naïf à +0,182 pour AlpaGasus+HR.

p19-05.png

Tableau 13 : Delta moyen de CoSDA-V2 avec exclusion d'une cellule par rapport à naïf. La première rangée est la référence toutes cellules, et les rangées suivantes montrent la moyenne lorsque la cellule nommée est exclue.
