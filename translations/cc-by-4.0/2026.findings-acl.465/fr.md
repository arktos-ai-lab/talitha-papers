> Machine translation (fr) of "NSL-MT: Linguistically Informed Negative Samples for Efficient Machine Translation in African Low-Resource Languages" by Mamadou K. Keita, Christopher Homan, Huy Le, https://aclanthology.org/2026.findings-acl.465/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NSL-MT: Échantillons négatifs linguistiquement informés pour une traduction automatique efficace dans les langues africaines à faibles ressources

Mamadou K. Keita, Christopher Homan, Huy Le

**Affiliations**  
Mamadou K. KEITA1, Christopher Homan1, Huy Le1  
1Rochester Institute of Technology

## Résumé

Nous introduisons la traduction automatique par apprentissage par espace négatif (NSL-MT), une méthode d'entraînement pour les langues sous-dotées, qui augmente les données parallèles limitées avec des violations synthétiquement générées de la grammaire de la langue cible et pénalise explicitement le modèle lorsqu'il attribue une probabilité élevée à ces sorties linguistiquement invalides. NSL-MT apporte des améliorations par rapport à toutes les références que nous avons testées, y compris des gains de BLEU de 3-12% pour les modèles performants et des gains de 56-89% pour les modèles manquant de soutien initial décent. De plus, NSL-MT offre un multiplicateur d'efficacité des données de 5x : l'entraînement avec 1 000 exemples égale ou dépasse l'entraînement normal avec 5 000 exemples. NSL-MT fournit ainsi une méthode d'entraînement alternative efficace pour les contextes où les données parallèles sont limitées.

## 1 Introduction

Pour les langues bien dotées, où des millions de phrases parallèles sont disponibles pour l'entraînement, la traduction automatique neuronale (TA) a connu des avancées remarquables ces dernières années (Zhang et Zong, 2020). Malheureusement, la majorité des 7 000+ langues du monde manquent de telles ressources d'entraînement abondantes, avec 15 000 paires de phrases étant la limite pratique. Pour ces langues à faibles ressources, la collecte de données parallèles est coûteuse (Magueresse et al., 2020). Pourtant, l'expertise linguistique existe souvent sous la forme de locuteurs natifs qui peuvent articuler des règles de grammaire. Cette condition reflète la réalité pour des centaines de langues africaines, indigènes et minoritaires dans le monde. De plus, bon nombre de ces langues existent dans des contextes sociolinguistiques où les langues «coloniales» à ressources élevées dominent la communication et l'éducation officielles (ONU, 2023), ce qui laisse de grandes populations, souvent peu alphabétisées, incapables d'accéder à des informations importantes dans leur langue maternelle.

p01-01.png

Figure 1 : Comparaison de l'efficacité des données entre l'entraînement normal et NSL-MT pour différentes tailles d'ensemble d'entraînement. NSL-MT atteint de hautes performances pour toutes les tailles de données, avec les gains relatifs les plus importants se produisant pour les plus petites tailles de données.

Dans cette recherche, nous nous demandons : pouvons-nous exploiter les connaissances linguistiques explicites pour compenser le manque de données parallèles ?

Dans l'entraînement de la TA neuronale classique, les modèles peuvent, avec suffisamment de données, apprendre les limites entre les sorties acceptables et inacceptables en observant les motifs de distribution. Dans les contextes à faibles ressources, cet apprentissage implicite échoue. Les modèles rencontrent trop peu d'exemples pour distinguer de manière fiable les motifs grammaticaux du bruit. Il en résulte des erreurs caractéristiques, telles que l'ordre des mots de la langue source imposé, la morphologie appliquée ou les mots de fonction insérés dans la langue cible.

Pour surmonter ces défis, nous proposons l'apprentissage par espace négatif pour la traduction automatique (NSL-MT), une approche qui enseigne explicitement aux modèles ce qu'il ne faut pas générer. NSL-MT combine deux innovations :

Tout d'abord, il génère des exemples négatifs difficiles guidés linguistiquement. Les méthodes d'apprentissage par contraste (Chen et al., 2020; Gao et al., 2021) échantillonnent généralement des négatifs à partir de la distribution d'entraînement ou appliquent une augmentation générique. Ces négatifs sont souvent éloignés des limites de décision et fournissent un signal d'apprentissage faible. En revanche, nos exemples sont générés pour se rapprocher de la limite de décision et présentent les erreurs caractéristiques de la TA à faibles ressources.

Deuxièmement, il modifie l'objectif d'entraînement plutôt que la distribution (positive) des données d'entraînement. Les méthodes d'augmentation de données comme la rétrotraduction ou la paraphrase créent des exemples positifs supplémentaires tout en maintenant des objectifs standard de vraisemblance maximale (Qumar et al., 2025; Mallinson et al., 2017; Sennrich et al., 2016).

Nos contributions :

NSL-MT, une approche d'apprentissage qui encode les contraintes linguistiques comme des pénalités pondérées en fonction de la gravité dans la fonction de perte, apprenant aux modèles à éviter les sorties linguistiquement invalides. Tous les codes seront open-source lors de l'acceptation.

Des expériences montrant, entre autres, que NSL-MT:

fournit des améliorations cohérentes sur quatre architectures de modèles avec des gains allant jusqu'à 89 % en score BLEU pour les modèles qui ne prennent pas en charge initialement les langues cible, et des gains substantiels, bien que plus modestes, pour les autres modèles.

offre un multiplicateur d'efficacité de données 5x, c'est-à-dire un entraînement avec NSL-MT sur des exemples 1K correspond ou dépasse l'entraînement normal sur des exemples 5K.

## 2 Travaux connexes

Les premières approches de la traduction automatique à faibles ressources étaient axées sur l’apprentissage par transfert à partir de langues à ressources élevées (Zoph et al., 2016) ou sur l’apprentissage multilingue qui partage des représentations entre les familles linguistiques (Aharoni et al., 2019). Ces méthodes surpassent les références monolingues mais peinent lorsque les langues source et cible diffèrent typologiquement (Muller et al., 2022). Notre travail aborde cette limitation en encodant explicitement les différences structurelles interlingues sous forme de contraintes négatives.

De récents modèles multilingues pré-entraînés démontrent un bon transfert entre les langues. Le modèle mT5 (Xue et al., 2021) pré-entraîne sur 101 langues en utilisant un objectif de prédiction de segments masqués, tandis que NLLB (Team et al., 2022) entraîne sur 200 langues en utilisant une combinaison de données parallèles et de rétrotraduction. AfriMT5 (Adelani et al., 2022) spécialise le pré-entraînement multilingue pour les langues africaines. Ces modèles offrent d'excellents points de départ, mais nécessitent encore un ajustement fin pour obtenir de bonnes performances sur les langues peu dotées. Nous démontrons que NSL-MT améliore l'efficacité de réglage fin à travers différentes architectures de modèles.

Les méthodes d'augmentation de données créent des exemples d'entraînement synthétiques pour augmenter la taille effective de l'ensemble de données. La rétrotraduction génère des phrases sources à partir de données monolingues cibles, tandis que la paraphrase crée des traductions alternatives de phrases parallèles existantes (Qumar et al., 2025; Mallinson et al., 2017; Sennrich et al., 2016). Ces approches modifient la distribution de l'entraînement et maintiennent les objectifs de vraisemblance maximale standard. NSL-MT diffère fondamentalement en modifiant l'objectif d'entraînement lui-même pour inclure des preuves négatives. De plus, la rétrotraduction nécessite des modèles forts dans le sens inverse qui n'existent pas pour la plupart des langues peu dotées. NSL-MT nécessite uniquement des connaissances linguistiques, que les locuteurs natifs peuvent fournir.

L'apprentissage contrastif s'est avéré efficace pour l'apprentissage de représentations et le traitement automatique des langues (Gao et al., 2021; Chen et al., 2020). Ces méthodes apprennent en distinguant les exemples positifs des exemples négatifs dans l'espace de plongement. Elles sont particulièrement efficaces pour apprendre les préférences humaines, mais cela nécessite un retour d'information de la part des humains (Hejna et al., 2024), une ressource relativement coûteuse. NSL-MT partage le principe fondamental de l'apprentissage à partir de preuves négatives, mais fonctionne au niveau de la phrase plutôt qu'au niveau de la représentation. Là où les méthodes contrastives génèrent des négatifs par échantillonnage aléatoire ou augmentation de données, NSL-MT s'appuie sur des violations linguistiques ciblées, créant des négatifs difficiles qui traitent exclusivement des modes de défaillance connus. Cette distinction s'avère utile pour les contextes peu dotés, où les négatifs aléatoires se révèlent insuffisants ou nuisibles au signal d'apprentissage.

L'apprentissage par renforcement à partir de retours humains (RLHF) est largement utilisé pour aligner les modèles de langage sur les préférences humaines (Ouyang et al., 2022). Les méthodes RLHF, comme l'optimisation directe des préférences (DPO) ou ΦPO (Rafailov et al., 2024; Azar et al., 2023), entraînent des modèles de récompense sur les jugements humains de la qualité des sorties, puis utilisent ces récompenses pour le réglage fin des modèles de génération. Cette approche partage l'objectif de NSL-MT d'enseigner aux modèles ce qu'ils ne doivent pas générer. Cependant, le RLHF nécessite de recueillir des jugements humains à grande échelle, ce qui est relativement coûteux, en particulier pour les langues à faibles ressources. NSL-MT fournit une alternative pratique en codant les contraintes linguistiques qui seraient coûteuses à apprendre à partir de la rétroaction humaine. Alors que le RLHF apprend à partir de préférences humaines implicites, le NSL-MT encode des règles linguistiques explicites.

Les travaux sur le transfert interlingue ont étudié comment la typologie linguistique affecte le succès du transfert. Les études montrent que la similarité syntaxique prédit mieux l'efficacité du transfert que la parenté ou la proximité géographique (Blaschke et al., 2025; Lin et al., 2019). Cette découverte s'aligne sur notre étude d'ablation de type de contrainte, qui révèle que différentes catégories de violation contribuent différemment à travers les langues en fonction de leurs propriétés typologiques. Nos résultats confirment que le transfert efficace nécessite une attention explicite aux différences structurelles entre les langues source et cible.

Les recherches sur l'ajustement par instructions ont montré que les descriptions de tâches et les démonstrations améliorent les performances des modèles (modèles de langage) sur les tâches en aval (Wei et al., 2022). Ce travail démontre la valeur de la spécification explicite des tâches au-delà de l'apprentissage implicite des motifs. NSL-MT applique des principes similaires à la qualité de traduction en spécifiant explicitement ce qui constitue des sorties incorrectes. Alors que l'ajustement par instructions indique aux modèles ce qu'ils doivent faire, NSL-MT leur indique également ce qu'ils ne doivent pas faire.

## 3 NSL-MT

NSL-MT est une approche d'entraînement, et une implémentation du paradigme Principled Learning (PrL) (Keita et al., 2025), qui enseigne explicitement aux modèles de traduction ce qu'ils ne doivent pas générer. NSL-MT augmente les données parallèles avec des exemples négatifs générés synthétiquement qui violent des contraintes linguistiques spécifiques. Le modèle apprend à attribuer une probabilité plus faible à ces violations, améliorant ainsi sa compréhension de la structure correcte de la langue cible.

Principe de base : La plupart des entraînements de TA neuronale optimisent le modèle pour maximiser la probabilité de traductions correctes. Cependant, l'estimation du maximum de vraisemblance seule ne fournit aucune indication explicite sur ce que le modèle devrait éviter. NSL-MT comble cette lacune en introduisant un objectif contrastif qui pénalise le modèle pour l'attribution d'une probabilité élevée aux sorties linguistiquement invalides.

## 3.1 Génération de violations

Pour chaque paire de phrases parallèles (x, y) dans l'ensemble d'entraînement, nous générons un ensemble d'exemples négatifs V(y) = {v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>k</sub>} où chaque v<sub>i</sub> est une version corrompue de y qui viole des règles grammaticales ou structurelles spécifiques de la langue cible. Nous définissons trois catégories de violations :

Les violations morphologiques corrompent la structure interne des mots. Pour les langues sans genre grammatical, nous ajoutons des marqueurs de genre du style d'une langue riche en ressources (le français dans notre cas). Pour les langues avec des systèmes de classes nominales, nous substituons des affixes de classe incorrects. Pour la formation du pluriel, nous remplaçons les marqueurs spécifiques à la langue par le pluriel français -s. Ces violations ciblent des schémas d'accord que les modèles à faibles ressources ne parviennent souvent pas à apprendre à partir des seuls exemples positifs.

Les violations syntaxiques modifient l'ordre et les relations structurelles. Nous appliquons des transformations de l'ordre des mots qui imposent des modèles SVO français sur des langues SOV ou VSO. Nous déplaçons les adjectifs de leur position post-nominale correcte vers la position pré-nominale courante en français. Nous remplaçons les postpositions par des prépositions françaises. Ces violations empêchent le modèle de se rabattre sur la syntaxe de la langue source.

Les violations lexicales introduisent des choix de vocabulaire inappropriés. Nous insérons des articles en français où la langue cible utilise des suffixes. Nous ajoutons des verbes auxiliaires français là où la langue cible utilise des systèmes de marquage différents. Nous appliquons les modèles de négation du français au lieu des approches de négation de la langue cible. Ces violations traitent des interférences provenant de schémas de langue source à ressources élevées.

Chaque type de violation t porte un poids de sévérité associé s<sub>t</sub> ∈ [0, 1] qui reflète son impact sur la compréhension. Nous attribuons une sévérité plus élevée aux violations qui violent fondamentalement l'accord grammatical (s<sub>t</sub> = 1,0) et une sévérité plus faible aux violations qui affectent le style mais préservent le sens de base (s<sub>t</sub> = 0,6).

## 3.2 Objectif d'entraînement

NSL-MT combine des signaux d'apprentissage positifs et négatifs dans un objectif unifié. Pour un lot d'entraînement contenant à la fois des traductions correctes et des violations générées, nous calculons

p03-01.png

où α est un hyperparamètre de pondération.

Algorithme 1 Entraînement de NSL-MT

p04-01.png

Nous définissons la perte positive comme d'habitude:

p04-02.png

où θ représente les paramètres du modèle.

Pour les exemples négatifs, nous voulons que le modèle assigne une faible probabilité à des sorties linguistiquement invalides. Cela se fait en minimisant la log-probabilité (pondérée par la sévérité) des violations :

p04-03.png

où s(v) est le poids de sévérité de la violation v. Une sévérité plus élevée signifie une pénalité plus forte lorsque le modèle apprécie une mauvaise sortie.

## 3.3 Mise en œuvre

L'algorithme 1 présente la procédure d'entraînement de NSL-MT. Pour chaque exemple d'entraînement, nous générons des violations pour empêcher le modèle de mémoriser des séquences corrompues spécifiques. Nous échantillonnons le nombre de violations uniformément entre 3 et 5 par exemple positif, créant un ratio de 3:1 à 5:1 d'exemples négatifs à positifs.

Nous mettons en œuvre des générateurs de violations sous forme de systèmes à base de règles qui encodent des connaissances linguistiques sur les schémas d'erreurs courants. Chaque générateur prend une phrase cible correcte y et produit une version corrompue v avec son score de sévérité s. Les générateurs fonctionnent de la même manière pour une entrée donnée et un type de violation, mais nous introduisons du hasard en échantillonnant les violations à appliquer et dans quel ordre.

Pendant l'entraînement, nous mélangeons les exemples positifs et négatifs au sein de chaque lot afin d'empêcher le modèle d'apprendre des motifs basés sur la position. Nous appliquons des techniques standard telles que l'écrêtage de gradient et le préchauffage du taux d'apprentissage pour assurer une optimisation stable.

## 4 Expériences et résultats

Nous étudions les questions suivantes.

RQ1. Les règles négatives explicites encodées dans la fonction de perte améliorent-elles la qualité de traduction à faible ressource par rapport à l'entraînement standard à vraisemblance maximale?

RQ2. Comment l'efficacité de NSL-MT varie-t-elle avec la taille des données d'entraînement, et à quel seuil NSL-MT offre-t-il un bénéfice relatif maximal ?

RQ3. Quels types de contraintes linguistiques contribuent le plus à la qualité de traduction?

Nous concevons nos expériences pour refléter des scénarios réalistes de traduction à faibles ressources. Nous envisageons un contexte où les données parallèles annotées sont limitées (au maximum 15 000 paires de phrases) et où le coût de la création de corpus parallèles supplémentaires est élevé. Cependant, les locuteurs bilingues qui comprennent à la fois la langue source et la langue cible peuvent recueillir des règles grammaticales et des schémas d'erreurs courants en quelques heures.

Pour valider NSL-MT dans ces conditions, nous sélectionnons trois langues parlées en Afrique de l'Ouest : le Zarma (famille nilo-saharienne), le Bambara (famille mandé) et le Fulfulde (famille atlantique-congo). Nous avons également testé la traduction de l'anglais vers les langues africaines (voir la section C).

## 4.1 Configuration expérimentale

Nous utilisons un jeu de données d'instructions multi-domaines, InstructLR (Keita et al., 2026). Le jeu de données a 3 benchmarks de 50 000 exemples pour chacune de nos trois langues et chaque instruction a sa traduction française. Pour chaque langue, nous extrayons 15 000 paires de phrases d'instruction pour l'entraînement, 500 paires pour la validation et 1 000 paires pour le test. Nous nous assurons qu'il n'y ait pas de chevauchement entre les partitions et que tous les modèles soient entraînés sur les mêmes ensembles sélectionnés.

Modèles Nous évaluons NSL-MT sur quatre modèles de traduction multilingue qui couvrent différentes architectures:

NLLB-200-distilled-600M (Team et al., 2022): Un modèle de 600M de paramètres entraîné sur 200 langues Nous affinons la version distillée sur nos langues cibles.

AfriMT5-base (Adelani et al., 2022) : Un modèle codeur-décodeur de 300M de paramètres pré-entraîné sur 17 langues africaines.

mT5-base (Xue et al., 2021): Une variante multilingue de T5 pré-entraînée sur 101 langues en utilisant la modélisation de langage masqué, avec 580M de paramètres.

mT5-small: Une version de mT5 avec 300M de paramètres. Nous incluons ce modèle pour tester l'efficacité de NSL-MT sur des architectures plus petites.

Les configurations d'entraînement sont détaillées dans la section A.

## 4.2 Résultats

Le tableau 1 présente les performances de NSL-MT par rapport à l’apprentissage standard pour tous les modèles et toutes les langues. NSL-MT surpasse l'apprentissage normal pour toutes les métriques d'évaluation et les architectures de modèles.

NSL-MT apporte des améliorations sur toutes les architectures de modèles. Pour NLLB-200, qui affiche déjà de bonnes performances grâce à son pré-entraînement à grande échelle, NSL-MT fournit des gains modestes mais allant de 3,5 % à 11,7 % d'amélioration BLEU. Pour AfriMT5-base, qui montre une performance de référence modérée, NSL-MT produit des améliorations allant de 56,5 % à 89,2 % en BLEU. Pour mT5-base et mT5-small, qui peinent sur ces langues peu dotées sans NSL-MT, les améliorations sont plus importantes.

L'ampleur de l'amélioration est inversement corrélée avec la performance de base. Les modèles qui traduisent déjà raisonnablement bien bénéficient moins de NSL-MT, tandis que les modèles qui produisent de mauvaises traductions sans NSL-MT montrent des gains.

Sur l'ensemble des métriques, BLEU affiche les améliorations relatives les plus importantes, suivies de chrF++, puis de COMET. BLEU mesure les correspondances exactes des n-grammes et se révèle donc particulièrement sensible aux erreurs grammaticales que cible NSL-MT. chrF++ fonctionne au niveau des caractères et montre des améliorations plus petites mais toujours présentes. COMET, qui repose sur des représentations sémantiques apprises, montre des gains cohérents mais plus modestes.

Évaluation humaine Deux locuteurs natifs bénévoles par langue ont évalué à l'aveugle 50 échantillons aléatoires. Pour chaque échantillon, les annotateurs ont sélectionné leur traduction préférée, la référence ou les sorties NSL-MT, et ont évalué la confiance sur une échelle de 1 à 5 (1 = pas sûr, 5 = très sûr).

Le tableau 2 montre que, pour chaque langue, les deux annotateurs ont préféré les sorties NSL-MT sur tous les échantillons (κ de Cohen = 1,000, p < 0,001). Les notes de confiance moyennes ont dépassé 4.0/5.0 pour les deux langues, avec une concordance inter-juges de 79,5 % pour les correspondances exactes et de 93,2 % dans un intervalle de ±1 point. Le score de cohérence parfaite dans toutes les langues est justifiable par le fait qu'avec des échantillons limités, les lignes de base ont produit des sorties très "incorrectes", parfois même illisibles; alors que NSL-MT a produit des sorties, bien que pas totalement correctes, acceptables par rapport aux modèles de base.

## 4.3 Étude d'ablation

Nous menons une étude d’ablation pour déterminer quelles catégories de contraintes linguistiques contribuent le plus à la performance NSL-MT. Nous entraînons des modèles de base AfriMT5 en utilisant uniquement des violations morphologiques, uniquement des violations syntaxiques ou uniquement des violations lexicales, et les comparons à l'approche complète NSL-MT qui combine les trois catégories.

Le tableau 3 présente les résultats. Chaque type de contrainte surpasse individuellement la ligne de base, confirmant que les trois catégories fournissent un signal d'apprentissage utile. Cependant, la contribution relative varie selon la langue.

Pour le zarma, les violations lexicales fournissent la plus grande contribution individuelle (+12,4 BLEU), suivies des violations morphologiques (+11,6 BLEU) et des violations syntaxiques (+7,0 BLEU). Ce schéma reflète la dépendance du zarma aux particules et aux auxiliaires, confirmée par notre ensemble de règles.

Pour le bambara, les violations syntaxiques dominent (+11,7 BLEU), surpassant les violations morphologiques (+7,7 BLEU) et lexicales (+3,7 BLEU).

Pour le fulfulde, les violations morphologiques contribuent le plus (+13,9 BLEU), les violations lexicales aident également (+11,5 BLEU), tandis que les violations syntaxiques fournissent un avantage minimal (+0,7 BLEU).

L'approche complète NSL-MT qui combine tous les types de contraintes surpasse toute catégorie individuelle, avec des gains allant de 4.1 à 7.3 BLEU par rapport au meilleur type de contrainte individuel. Cet effet additif indique que les différentes catégories de violations saisissent des aspects complémentaires des caractéristiques linguistiques.

## 4.4 Analyse de l'efficacité des données

Nous étudions comment les performances de NSL-MT évoluent avec la taille des données d'entraînement. Nous entraînons des modèles AfriMT5-base avec 100, 500, 1 000 et 5 000 phrases parallèles, en utilisant à la fois un entraînement normal et NSL-MT. La figure 1 montre les courbes d'apprentissage pour les trois langues à travers les trois mesures.

p06-01.png

Tableau 1: Principaux résultats comparant l’apprentissage de base et le NSL-MT à travers quatre architectures de modèles sur trois langues africaines. Nous entraînons tous les modèles sur 15 000 phrases parallèles. ∆ montre l’amélioration relative ((NSL-MT − baseline) / baseline × 100%).

p06-02.png

Tableau 2 : Évaluation humaine montrant une préférence pour NSL-MT par rapport à la référence NLLB sur 50 échantillons par langue, avec des notes de confiance élevées. Accord exact inter-annotateurs : 79,5 %, dans ±1 : 93,2 %. *** p < 0,001

NSL-MT surpasse l'entraînement normal à toutes les tailles de données, pour toutes les langues et tous les critères. L'avantage de la NSL-MT augmente à mesure que les données deviennent limitées. À 100 exemples, l'entraînement normal produit des scores BLEU proches de zéro (0,01-0,04), tandis que NSL-MT atteint 0,55-3,38 BLEU, ce qui représente des gains de 0,5-3,3 points. À 500 exemples, NSL-MT fournit des gains de 5,7-8,1 points BLEU. À 1 000 exemples, NSL-MT atteint 13,55-15,15 BLEU par rapport à 3,12-7,23 pour l'entraînement normal, ce qui représente des améliorations de 8,3-11,0 points. À 5 000 exemples, NSL-MT maintient des avantages substantiels avec des gains de 17,8 à 21,4 points BLEU.

Le tableau 4 quantifie l'efficacité des données de NSL-MT en comparant les performances à différentes tailles de données. NSL-MT avec 1 000 exemples égale ou dépasse l'entraînement normal avec 5 000 exemples pour le Zarma sur toutes les métriques. Pour le Bambara et le Fulfulde, NSL-MT avec 1 000 exemples atteint 76 à 90 % de la performance de l'entraînement normal avec 5 000 exemples. Cette constatation démontre que NSL-MT fournit un multiplicateur d'efficacité des données 5x en termes pratiques.

Les courbes d'apprentissage révèlent que les avantages de NSL-MT demeurent même lorsque les données augmentent. Tandis que l'amélioration diminue, l'écart entre le NSL-MT et l'entraînement normal continue de s'élargir. À 15 000 exemples, NSL-MT surpasse toujours l'entraînement normal par des marges de 17,3 à 18,8 points BLEU.

## 4.5 Analyse inter-architecture

Nous examinons si les améliorations NSL-MT se généralisent à travers les architectures de modèles en calculant la corrélation entre les gains NSL-MT à travers les quatre modèles testés. Pour chaque langue et chaque métrique, nous calculons les coefficients de corrélation de Pearson entre les grandeurs d'amélioration observées pour différentes paires de modèles.

Les résultats montrent de fortes corrélations positives (moyenne r = 0,82, p < 0,01) entre les améliorations des architectures. Les langues qui bénéficient le plus de NSL-MT sur une architecture ont tendance à bénéficier le plus sur d'autres architectures. Cette découverte suggère que NSL-MT est davantage centrée sur les propriétés linguistiques que sur l'indépendance architecturale.

Nous observons également une exception: mT5-small montre de grandes améliorations par rapport aux modèles plus grands. Nous attribuons ce schéma à la difficulté accrue d'apprendre des schémas linguistiques complexes avec une capacité de modèle limitée. NSL-MT offre une forte valeur lorsque le modèle ne peut pas facilement apprendre des motifs par l'apprentissage implicite seul.

## 4.6 Analyse des erreurs

Nous analysons manuellement 100 traductions échantillonnées aléatoirement du modèle AfriMT5-base pour chaque langue, en comparant les erreurs lors de l'entraînement normal par rapport à NSL-MT. Nous classons les erreurs en catégories morphologiques (accord, flexion), syntaxiques (ordre des mots, structure des phrases), lexicales (choix de mot inapproprié), et sémantiques (préservation du sens).

NSL-MT réduit les erreurs morphologiques de 73 % en moyenne dans toutes les langues, avec la plus grande réduction (81 %) pour le fulfulde. Les erreurs syntaxiques diminuent de 68% en moyenne, avec la plus forte réduction (76%) pour le bambara. Les erreurs lexicales diminuent de 61% en moyenne, avec la plus grande réduction (69%) pour le zarma. Les erreurs sémantiques montrent un changement minimal (réduction de 3%), indiquant que NSL-MT améliore la forme sans perdre de sens.

p07-01.png

Tableau 3 : Étude d'ablation montrant la contribution des différents types de contraintes. Nous entraînons tous les modèles sur 15 000 phrases parallèles en utilisant AfriMT5-base. Chaque ligne représente un entraînement avec uniquement le type de contrainte spécifié, à l'exception de Full NSL-MT qui utilise toutes les contraintes.

p07-02.png

Tableau 4 : Comparaison de l'efficacité des données montrant que NSL-MT avec moins d'exemples égale ou s'approche de l'entraînement normal avec 5 fois plus de données.

L'analyse des erreurs confirme que NSL-MT permet au modèle d'éviter les schémas d'erreur exacts que nous pénalisons lors de l'entraînement, tout en maintenant l'exactitude sémantique du texte source.

## 5 Discussion

Dans cette section, nous examinons les implications des résultats de nos expériences et explorons les mécanismes sous-jacents à l'efficacité de NSL-MT.

Pourquoi NSL-MT Fonctionne NSL-MT réussit car il traite un mode de défaillance spécifique des systèmes de TA neuronale. L'entraînement standard par maximum de vraisemblance optimise les modèles pour reproduire les traductions observées mais ne fournit aucune information explicite sur ce qui constitue une traduction invalide. Dans les contextes à ressources élevées, les modèles apprennent implicitement à éviter les erreurs en rencontrant suffisamment d'exemples positifs qui définissent les limites de l'acceptabilité grammaticale. Dans les contextes peu dotés, cet apprentissage implicite échoue car les données d'entraînement manquent de la couverture nécessaire pour établir des limites claires.

NSL-MT rend ces limites explicites. En générant des violations qui ciblent des schémas d'erreur connus, nous fournissons des preuves négatives qui nécessiteraient des ordres de grandeur de données parallèles supplémentaires pour apprendre implicitement. Un modèle entraîné sur 15 000 exemples positifs pourrait ne jamais voir suffisamment d’instances de l’ordre adjectif-nom correct pour déduire de manière fiable la règle. Cependant, l'exposition à 60 000 violations explicites de l'ordre adjectif-nom, soit 4 violations par exemple positif, crée un signal d'apprentissage sans ambiguïté.

Le mécanisme de pondération de la gravité est important pour l'efficacité de la NSL-MT. Toutes les erreurs n'ont pas la même importance pour la communication. Les violations de l'accord de genre dans les langues sans genre grammatical représentent des erreurs de catégorie fondamentales qui nuisent gravement à la compréhension. Les violations d'insertion d'articles créent des sorties maladroites mais généralement compréhensibles. En pondérant les violations en fonction de leur impact sur le sens, NSL-MT guide les modèles pour donner la priorité à l'évitement des erreurs tout en tolérant les écarts stylistiques mineurs si nécessaire.

Effets spécifiques à la langue L'étude d'ablation révèle que différents types de contraintes contribuent différemment selon les langues. Le zarma bénéficie le plus des contraintes lexicales en raison de sa forte dépendance aux particules et aux auxiliaires pour exprimer les relations grammaticales. Le bambara montre les gains les plus importants grâce aux contraintes syntaxiques, car son ordre rigide des mots SOV diffère des schémas SVO du français. Le fulfulde démontre de fortes améliorations grâce aux contraintes morphologiques.

Ces schémas valident notre motivation théorique pour NSL-MT. La méthode fonctionne le mieux lorsqu'elle cible les différences structurelles spécifiques entre les langues source et cible.

Efficacité des données Les résultats en termes d'efficacité des données révèlent deux schémas distincts d'efficacité de NSL-MT. À très faible taille de données (100-500 exemples), NSL-MT empêche l'échec complet de l'entraînement. Sans NSL-MT, les modèles produisent une sortie incohérente car ils manquent de signal suffisant pour identifier les schémas élémentaires. NSL-MT fournit une structure qui permet d'apprendre même à partir d'exemples positifs minimes.

À des tailles de données modérées (1 000 à 5 000 exemples), NSL-MT accélère la convergence vers des solutions que l'apprentissage normal atteindrait éventuellement avec plus de données. Le multiplicateur d'efficacité des données 5x que nous observons à 1 000 exemples représente un seuil pratique où NSL-MT rend les projets auparavant infaisables viables. La collecte de 5 000 phrases parallèles peut coûter des milliers de dollars, tandis que la création de 20 règles linguistiques nécessite des heures de consultation de locuteurs natifs.

À des tailles de données élevées (15 000+ exemples), NSL-MT continue d'améliorer les performances, mais l'avantage relatif diminue. Ce schéma suggère que NSL-MT compense principalement les données d'entraînement insuffisantes plutôt que de changer fondamentalement ce que les modèles peuvent apprendre. Compte tenu des données parallèles illimitées, l'entraînement normal pourrait éventuellement égaler les performances de NSL-MT. Cependant, des données parallèles illimitées restent irréalisables, pour l'instant, pour la plupart des langues peu dotées.

Généralisation inter-architectures NSL-MT améliore les quatre architectures testées elles-mêmes, ainsi que les tailles de paramètres. NLLB-200 bénéficie le moins parce que son pré-entraînement multilingue massif capture déjà de nombreux schémas interlingues. AfriMT5 profite car son pré-entraînement couvre les langues africaines mais n'atteint pas l'échelle de NLLB. Les variantes mT5 bénéficient le plus de NSL-MT.

Ce schéma de généralisation indique que l'efficacité de NSL-MT dépend davantage des propriétés linguistiques de la tâche de traduction que des choix architecturaux spécifiques. La méthode fonctionne en fournissant des informations dont les modèles ont besoin mais qu'ils ne peuvent pas facilement extraire à partir d'exemples positifs seuls et d'un petit ensemble d'entraînement. Toute architecture qui utilise l'apprentissage basé sur le gradient pour optimiser la vraisemblance bénéficiera de contraintes négatives explicites.

NSL-MT permet le développement de la TA pour des langues où les approches traditionnelles échouent en raison d'un manque de données parallèles suffisantes. La méthode nécessite deux ressources : un petit corpus parallèle et des locuteurs natifs capables de créer des règles grammaticales. La première ressource existe pour des centaines de langues mais est trop petite pour un entraînement efficace. La seconde ressource existe pour des milliers de langues mais reste sous-utilisée par les méthodes actuelles.

L'investissement de temps pour la mise en œuvre de NSL-MT demeure modeste. La création de générateurs de violations pour les trois langues de notre étude a nécessité environ 15 heures de consultation avec un linguiste plus 10 heures de programmation (si aucun outil d'IA n'est utilisé). Cet investissement produit des outils réutilisables qui s'appliquent à tout modèle de traduction. En revanche, la collecte de 10 000 phrases parallèles supplémentaires nécessiterait des semaines de temps de traduction et coûterait des milliers de dollars.

## 6 Conclusion

Nous introduisons l'apprentissage par espace négatif, une méthode d'entraînement qui enseigne aux modèles de traduction ce qu'il ne faut pas générer en augmentant les données parallèles standard avec des violations linguistiquement informées. NSL-MT aborde une limitation fondamentale de l'entraînement par maximum de vraisemblance dans des contextes peu dotés : les modèles reçoivent des informations massives sur les traductions correctes, mais aucune information explicite sur les traductions incorrectes. En générant des exemples négatifs qui violent des contraintes grammaticales spécifiques, NSL-MT fournit un signal d'apprentissage robuste qui nécessiterait autrement des ordres de grandeur supplémentaires de données parallèles. Nos expériences sur la traduction du français vers les langues africaines démontrent que NSL-MT améliore les performances sur différentes architectures de modèles. NSL-MT offre des avantages dans les scénarios avec des contraintes de données sévères, offrant un multiplicateur d'efficacité des données 5x à 1 000 exemples d'entraînement. Cette constatation est encore soulignée par les résultats de notre traduction de l’anglais vers les langues africaines menée sur encore moins d’exemples. La méthode s'avère la plus efficace pour les types de contraintes qui ciblent les différences structurelles spécifiques entre les langues source et cible, et confirme que la connaissance linguistique encodée sous forme de contraintes négatives permet un apprentissage plus efficace.

## 7 Limites

Nous reconnaissons plusieurs limites de notre travail qui suggèrent des orientations pour les recherches futures.

L'efficacité NSL-MT dépend de la qualité des générateurs de violations. Nos générateurs encodent les connaissances linguistiques obtenues grâce aux descriptions de grammaire et aux consultations de locuteurs natifs. Cependant, cette connaissance reste incomplète. Nous ciblons les schémas d'erreur courants, mais nous ne pouvons pas énumérer toutes les violations possibles de la grammaire de la langue cible. Des ensembles de violations plus complets pourraient améliorer davantage les performances de NSL-MT, mais leur création nécessite une analyse linguistique plus approfondie.

Couverture linguistique Nous évaluons NSL-MT sur seulement 6 langues. Nous n'utilisons aucun banc d'essai "important/connu" (par exemple, FLORES, etc) car ils ne correspondent pas à notre contexte peu doté. La plupart des langues de ces benchmarks sont des langues à ressources élevées, et ne correspondent pas à notre contexte. Cependant, nous reconnaissons cela comme une faiblesse puisque la « méthode communément adoptée » consiste à couvrir davantage de bancs d'essai.

Portée de l'évaluation Nous nous appuyons principalement sur des métriques automatiques et une évaluation humaine pour évaluer la qualité de traduction. Bien que BLEU, chrF++ et COMET soient en corrélation avec les jugements humains, ils ne capturent pas tous les aspects de l'adéquation de la traduction. COMET en particulier utilise des représentations apprises qui pourraient ne pas capturer pleinement les nuances sémantiques des langues peu dotées. De plus, l'évaluation humaine à petite échelle a été conçue intentionnellement comme décrit dans la section 4.2 pour refléter les contextes peu dotés. Nous reconnaissons que cela peut être considéré comme une limitation, surtout si vu sous l'angle centré sur les ressources élevées.

Coût de calcul NSL-MT augmente le temps d'entraînement d'environ 4 fois en raison des exemples négatifs supplémentaires dans chaque lot. Ce surcoût reste gérable pour les expériences de recherche mais pourrait poser des défis pour les cas à grande échelle. Le processus de génération de violations lui-même nécessite un calcul minimal mais introduit une complexité d'ingénierie.

Généralisation au-delà de la traduction Nous démontrons l'efficacité de NSL-MT pour la traduction automatique mais n'évaluons pas son applicabilité à d'autres tâches de génération de langage naturel. Le principe fondamental de l'apprentissage à partir d'exemples négatifs devrait se transférer à des tâches comme le résumé automatique, la génération de dialogues ou la correction d'erreurs grammaticales. Cependant, ces tâches peuvent nécessiter des stratégies de violation différentes de celles que nous utilisons pour la traduction.

## Notes

1 Cela nous motive à nous concentrer sur la traduction de langues à ressources élevées vers des langues à faibles ressources, plutôt que l’inverse, car une telle traduction permet un accès plus large à l’information.

2 Le français est choisi parce que les langues couvertes par notre étude coexistent avec lui. Les pays qui parlent ces langues ont le français parmi leurs langues officielles ou comme seule langue officielle.

3 Par scénario de faibles ressources, nous ne faisons pas référence à un nombre limité de locuteurs, mais à la disponibilité des ressources. Par conséquent, il n'est pas nécessaire de tester sur les langues africaines très bien dotées en ressources. Les langues sélectionnées sont vraiment peu dotées en ressources.

## Références

David Ifeoluwa Adelani and 1 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for african news translation. In Proceedings of NAACL-HLT, pages 3053–3070.

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of NAACL-HLT, pages 3874–3884.

Mohammad Gheshlaghi Azar, Mark Rowland, Bilal Piot, Daniel Guo, Daniele Calandriello, Michal Valko, and Rémi Munos. 2023. A general theoretical paradigm to understand learning from human preferences. Preprint, arXiv:2310.12036.

Verena Blaschke, Masha Fedzechkina, and Maartje ter Hoeve. 2025. Analyzing the effect of linguistic similarity on cross-lingual transfer: Tasks and experimental setups matter. Preprint, arXiv:2501.14491.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, Djibrila Diane, Solo Farabado Cissé, Koulako Moussa Doumbouya, Edoardo Ferrante, Alessandro Guasoni, Christopher Homan, Mamadou K. Keita, Sudhamoy DebBarma, Ali Kuzhuget, David Anugraha, and 7 others. 2025. Smol: Professionally translated parallel data for 115 under-represented languages. Preprint, arXiv:2502.12301.

Ting Chen, Simon Kornblith, Mohammad Norouzi, and Geoffrey Hinton. 2020. A simple framework for contrastive learning of visual representations. In International Conference on Machine Learning, pages 1597–1607. PMLR.

Tianyu Gao, Xingcheng Yao, and Danqi Chen. 2021. Simcse: Simple contrastive learning of sentence embeddings. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 6894–6910.

Joey Hejna, Rafael Rafailov, Harshit Sikchi, Chelsea Finn, Scott Niekum, W. Bradley Knox, and Dorsa Sadigh. 2024. Contrastive preference learning: Learning from human feedback without rl. Preprint, arXiv:2310.13639.

Mamadou K. Keita, Sebastien Diarra, Christopher M Homan, and Seydou Diallo. 2026. InstructLR: A scalable approach to create instruction dataset for under-resourced languages. In Proceedings of the 7th Workshop on African Natural Language Processing (AfricaNLP 2026), pages 17–36, Rabat, Morocco. Association for Computational Linguistics.

Mamadou K. Keita, Christopher Homan, and Sebastien Diarra. 2025. R2t: Rule-encoded loss functions for low-resource sequence tagging. Preprint, arXiv:2510.13854.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, and 1 others. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of ACL, pages 3125–3135.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. Preprint, arXiv:2006.07264.

Jonathan Mallinson, Rico Sennrich, and Mirella Lapata. 2017. Paraphrasing revisited with neural machine translation. In Proceedings of EACL, pages 881–893.

Benjamin Muller, Deepanshu Gupta, Siddharth Patwardhan, Jean-Philippe Fauconnier, David Vandyke, and Sachin Agarwal. 2022. Languages you know influence those you learn: Impact of language characteristics on multi-lingual text-to-text transfer. Preprint, arXiv:2212.01757.

Long Ouyang, Jeffrey Wu, Xu Jiang, and 1 others. 2022. Training language models to follow instructions with human feedback. Advances in Neural Information Processing Systems, 35:27730–27744.

Kishore Papineni and 1 others. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of ACL, pages 311–318.

Maja Popović. 2017. chrf++: words helping character n-grams. In Proceedings of WMT, pages 612–618.

Syed Matla Ul Qumar, Muzaffar Azim, and S. M. K. Quadri. 2025. Enhancing low-resource neural machine translation with decoding-based data augmentation. International Journal of Information Technology.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, and Chelsea Finn. 2024. Direct preference optimization: Your language model is secretly a reward model. Preprint, arXiv:2305.18290.

Ricardo Rei and 1 others. 2020. Comet: A neural framework for mt evaluation. In Proceedings of EMNLP, pages 2685–2702.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Improving neural machine translation models with monolingual data. In Proceedings of ACL, pages 86–96.

NLLB Team and 1 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

UN. 2023. Why indigenous languages matter. United Nations.

Jason Wei, Maarten Bosma, Vincent Y Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M Dai, and Quoc V Le. 2022. Finetuned language models are zero-shot learners. International Conference on Learning Representations.

Linting Xue and 1 others. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. Proceedings of NAACL-HLT, pages 483–498.

JiaJun Zhang and ChengQing Zong. 2020. Neural machine translation: Challenges, progress and future. Science China Technological Sciences, 63(10):2028–2050.

Barret Zoph, Deniz Yuret, Jonathan May, and Kevin Knight. 2016. Transfer learning for low-resource neural machine translation. In Proceedings of EMNLP, pages 1568–1575.

## A Configurations d'Expériences

Configuration d'entraînement Nous entraînons tous les modèles pendant 3 époques en utilisant une taille de lot de 16 et une longueur de séquence maximale de 128 tokens. Nous appliquons l'optimiseur AdamW avec un taux d'apprentissage de 2 × 10<sup>−5</sup> et un échauffement linéaire sur 500 étapes. Nous avons fixé le poids NSL-MT α = 0,7 basé sur des expériences préliminaires sur l'ensemble de validation. Nous écrêtons les gradients à une norme maximale de 1,0 pour assurer la stabilité de l'entraînement. Pour l'entraînement NSL-MT, nous générons 3-5 violations par exemple positif, créant un rapport approximatif de 4:1 d'exemples négatifs à positifs dans chaque lot.

Nous mettons en œuvre des générateurs de violations pour chaque langue cible en fonction des descriptions linguistiques et de la consultation des locuteurs natifs. Chaque générateur encode 15 à 20 violations de règles spécifiques couvrant des catégories morphologiques, syntaxiques et lexicales. Nous fixons les pondérations de sévérité à 1,0 pour les violations d'accord, 0,9 pour les violations d'ordre des mots, 0,8 pour les violations de position des adjectifs et 0,7 pour les violations d'insertion d'articles et auxiliaires.

Métriques d'évaluation Nous rapportons trois métriques pour évaluer la qualité de traduction : BLEU (Papineni et al., 2002), chrF++ (Popović, 2017), COMET (Rei et al., 2020).

Nous calculons également des intervalles de confiance à 95% en utilisant le rééchantillonnage bootstrap avec 1 000 itérations pour les scores BLEU et chrF++. Pour COMET, nous rapportons le score calculé sur tous les exemples de test.

## B Analyse hyperparamétrique

Nous menons des expériences supplémentaires pour évaluer la robustesse de NSL-MT aux choix d'hyperparamètres. Ces expériences utilisent la langue Zarma avec AfriMT5-base entraîné sur 5 000 exemples pendant 3 époques. Nous étudions deux hyperparamètres clés : le poids négatif α et le ratio de violation.

## B.1 Sensibilité alpha

L'hyperparamètre de poids négatifs α dans l'Équation 2 contrôle l'importance des exemples négatifs dans l'objectif d'entraînement. Nous testons quatre valeurs: α ∈ {0.3, 0.5, 0.7, 0.9} pour déterminer la sensibilité de NSL-MT à ce paramètre.

Le tableau 5 présente les résultats. La performance de NSL-MT reste stable pour différentes valeurs de α, avec des scores BLEU variant de seulement 0,54 points (27,13-27,67) et des scores chrF++ variant de 0,21 points (43,87-44,08). Les scores COMET montrent une stabilité similaire, allant de 0,7512 à 0,7535. Cette performance démontre que l'efficacité de NSL-MT ne dépend pas nécessairement d'un réglage α précis.

L'avantage appréciable des valeurs α inférieures (0,3-0,5) par rapport aux valeurs supérieures (0,9) suggère qu'une pénalisation trop agressive des exemples négatifs peut légèrement dégrader les performances. Toutefois, les différences demeurent dans les intervalles de confiance, ce qui indique que tout α ∈ [0,3, 0,9] produit des résultats concurrentiels. Nous avons sélectionné α = 0,7 pour nos expériences principales en fonction de la performance de l'ensemble de validation, mais ces résultats montrent que des choix alternatifs produiraient des résultats comparables.

p11-01.png

Tableau 5 : Analyse de sensibilité à l'alpha sur Zarma utilisant AfriMT5-base avec 5 000 exemples d'entraînement. La performance reste stable pour différentes valeurs de α, variant de moins de 2 % sur toutes les métriques.

## B.2 Sensibilité au ratio de violation

Le ratio de violation détermine combien d'exemples négatifs accompagnent chaque exemple positif pendant l'entraînement. Nous testons trois ratios en faisant varier le nombre de violations générées par exemple positif : 2:1 (génération de 1-2 violations), 4:1 (génération de 3-5 violations, notre valeur par défaut), et 6:1 (génération de 5-7 violations).

Le tableau 6 montre que le ratio de violation a un impact significatif sur l'efficacité de la NSL-MT. Le ratio de 2:1 produit des scores plus bas (19.44 BLEU, 35.52 chrF++, 0.7188 COMET), suggérant un signal négatif insuffisant pour un apprentissage efficace. Le ratio de 4:1 donne des performances modérées (27.11 BLEU, 43.71 chrF++, 0.7512 COMET), tandis que le ratio de 6:1 obtient les meilleurs résultats (30.69 BLEU, 47.64 chrF++, 0.7689 COMET).

Ces résultats révèlent que NSL-MT bénéficie de ratios de violation plus élevés, avec un ratio de 6:1 améliorant BLEU de 13,1% par rapport au ratio par défaut de 4:1 et de 57,8% par rapport au ratio de 2:1. Cela suggère que l'exposition des modèles à des exemples négatifs plus divers renforce leur capacité à distinguer les sorties valides des sorties invalides. Cependant, nous notons que des ratios plus élevés augmentent le coût de calcul proportionnellement. Le ratio 4:1 représente un équilibre pratique entre l'efficacité et l'efficience, bien que les chercheurs disposant de ressources informatiques suffisantes puissent bénéficier d'une utilisation de ratios 6:1 ou plus.

L'écart entre les ratios 2:1 et plus indique que NSL-MT nécessite un seuil minimum d'exemples négatifs pour fonctionner efficacement. Avec trop peu de violations, le modèle peut ne pas rencontrer une couverture suffisante des schémas d'erreur, limitant la capacité de NSL-MT à créer des limites grammaticales claires.

p11-02.png

Tableau 6 : Analyse de sensibilité du ratio de violation sur Zarma en utilisant AfriMT5-base avec 5 000 exemples d'entraînement. Des ratios de violation plus élevés fournissent un signal d'apprentissage plus fort, avec 6:1 surpassant 4:1 de 13,1 % BLEU et 2:1 de 57,8 % BLEU.

## B.3 Discussion

Ces expériences démontrent que NSL-MT offre des propriétés de robustesse souhaitables. L'hyperparamètre α montre une sensibilité minimale, permettant à quiconque de sélectionner des valeurs dans la plage [0.3, 0.9] sans réglage minutieux. Cette robustesse simplifie l'utilisation de la NSL-MT pour les nouvelles paires de langues où les données de validation peuvent être limitées.

En revanche, le ratio de violation nécessite une considération plus approfondie. Nos résultats suggèrent d'utiliser des ratios d'au moins 4:1, avec 6:1 ou plus offrant des avantages supplémentaires lorsque les ressources computationnelles le permettent. Les solides gains de performance obtenus grâce à des ratios plus élevés valident le principe de base de NSL-MT : des preuves négatives explicites accélèrent l'apprentissage, et des preuves plus négatives produisent des améliorations plus fortes.

Nous observons également que ces résultats appuient nos principaux résultats. Le rapport 4:1 utilisé dans nos expériences primaires représente un choix conservateur qui équilibre efficacité et efficience. Les résultats encore plus forts à 6:1 suggèrent que nos améliorations rapportées peuvent « sous-estimer » le plein potentiel de NSL-MT lorsque les contraintes de calcul sont gérables.

## C Expériences supplémentaires

Nous avons ensuite mené d'autres expériences pour confirmer les aspects indépendants de la langue. Nous avons sélectionné anglais → 3 langues africaines : Igbo, Luganda et Swahili. Nous avons sélectionné la partie SMOLSENT de l’ensemble de données SMOL (Caswell et coll., 2025). La portion contenait : 863 lignes (certaines contiennent plusieurs phrases) que nous avons divisées en 90 % et 10 %. Nous avons utilisé la même configuration que l'expérience principale dans la section 4, et nous rapportons les scores BLEU et Chrf++. Nous avons utilisé NLLB, AfriMT5-base et AfriMT5-base. Le tableau 7 présente les résultats pour la traduction de l'anglais vers les langues africaines.

NSL-MT apporte des améliorations aux trois paires de langues anglais-langues africaines et aux architectures de modèles. Pour la NLLB-200, le swahili affiche le gain le plus important avec BLEU passant de 2,29 à 40,02 (+1648,0%). Igbo passe de 27,69 à 35,93 BLEU (+29,8%), tandis que Luganda plus que double de 7,77 à 19,56 (+151,8%).

Pour mT5-base et AfriMT5-base, les scores globaux restent faibles en raison du support initial limité des modèles pour ces langues, mais les gains relatifs restent considérables. mT5-base obtient des améliorations allant de 113,3 % à 7957,1 % selon les langues, tandis qu'AfriMT5-base montre des gains de 71,9 % à 3130,0 %. Même lorsque la performance globale reste modeste, NSL-MT apporte des améliorations non négligeables.

De plus, le schéma s'aligne avec nos principaux résultats sur la traduction du français vers les langues africaines (Section 4). NSL-MT fournit les gains relatifs les plus importants pour les langues où les performances de référence sont les plus faibles (swahili et luganda pour la plupart des modèles) et des améliorations plus petites là où les références sont modérément performantes (Igbo pour NLLB-200). Cela confirme que NSL-MT apporte le plus de valeur lorsque les modèles manquent de connaissances suffisantes sur la structure de la langue cible.

## D Détails de génération de violation

Cette section décrit les générateurs de violation pour chacune des six langues dans nos expériences. Chaque générateur code les connaissances linguistiques sur les schémas d'erreur communs qui résultent de l'interférence interlinguale. Nous organisons les violations en trois catégories : morphologiques (affectant la structure interne des mots), syntaxiques (affectant l'ordre des mots et la structure des phrases), et lexicales (affectant le choix du vocabulaire et l'utilisation des mots fonctionnels).

Architecture du générateur Chaque générateur de violations suit une architecture commune. Étant donnée une phrase cible correcte y, le générateur produit un ensemble de phrases corrompues V(y) en appliquant des transformations à base de règles. Chaque transformation cible une propriété grammaticale spécifique de la langue cible. Le générateur renvoie des tuples de (vio-lated_text, violation_type, severity_weight) où les poids de sévérité vont de 0,6 à 1,0 en fonction de l'impact de la violation sur la compréhension.

Pour chaque exemple d'entraînement, nous échantillonnons 3 à 5 violations parmi les types de violations disponibles. Cet échantillonnage introduit une variation du signal d'entraînement tout en maintenant une couverture cohérente des schémas d'erreur. Les générateurs fonctionnent de manière « déterministe » pour un type de violation donné, mais nous choisissons au hasard les violations à appliquer et dans quel ordre.

## D.1 Violations en zarma

Le zarma fait partie de la famille des langues nilo-sahariennes et diffère du français par l’ordre des mots (SOV vs. SVO), le placement des adjectifs (post-nominal vs. pré-nominal) et le marquage des temps (auxiliaires vs. conjugaison). Le tableau 8 présente les types de violation avec des exemples.

## D.2 Violations en bambara

Le bambara fait partie de la famille des langues mandéennes et a un ordre de mots SOV strict, des postpositions (plutôt que des prépositions), et utilise le suffixe -w pour la pluralisation. Le tableau 9 présente les types de violation.

## D.3 Violations en fulfulde

Le fulfulde fait partie de la famille de langues de l'Atlantique-Congo et possède un système complexe de classes nominales avec plus de 20 classes. Chaque classe a des suffixes singuliers et pluriels distincts, et les marqueurs d'accord doivent correspondre entre les déterminants, les adjectifs et les verbes. Le tableau 10 présente les types de violation.

p13-01.png

Tableau 7 : Résultats pour la traduction de l'anglais vers les langues africaines à travers trois modèles.

p13-02.png

Tableau 8 : Types de violations en Zarma avec des exemples.

## D.4 Violations en swahili

Le swahili fait partie de la famille de langues bantoues et possède un système de classes nominales étendu avec un accord basé sur les classes pour les verbes, les adjectifs et les possessifs. Le tableau 11 présente les types de violation.

## D.5 Violations en igbo

L'igbo fait partie de la famille de langues Atlantique-Congo et présente une harmonie vocalique, des distinctions tonales et des constructions de verbes en série. Le tableau 12 présente les types de violation.

## D.6 Violations en luganda

Le luganda fait partie de la famille de langues bantoues et partage de nombreuses caractéristiques avec le swahili, notamment un accord nominal étendu et une morphologie verbale agglutinante. Le tableau 13 présente les types de violation.

## D.7 Guides de mise en œuvre

Nous implémentons chaque générateur de violation comme une classe Python avec des méthodes pour chaque type de violation. Les générateurs partagent une interface commune : étant donné une paire de phrases source-cible, ils renvoient une liste de tuples (violated_text, violation_type, severity).

Chaque générateur applique des violations à travers des opérations de manipulation de chaîne : remplacement de suffixe pour les violations morphologiques, réordonnancement de mot pour les violations syntaxiques, et insertion/suppression de mot pour les violations lexicales. Nous utilisons des expressions régulières pour identifier les emplacements candidats pour les violations et appliquer des transformations uniquement lorsque le motif cible correspond.

Pour éviter les violations dégénérées, nous incluons des contrôles qui garantissent: (1) que le texte violé diffère de l'original, (2) que le texte violé n'est pas vide et (3) que la même violation n'apparaît pas plusieurs fois dans l'ensemble de violations. Nous limitons également le nombre de violations par phrase pour éviter une corruption excessive qui pourrait masquer le signal d'apprentissage.

p14-01.png

Tableau 9 : Types de violation en bambara avec des exemples.

Les poids de gravité sont attribués en fonction du jugement linguistique sur la mesure dans laquelle chaque type de violation affecte la compréhension. Les violations d'accord (classe nominale, genre, accord verbal) reçoivent les poids les plus élevés (1,0) car elles perturbent la structure grammaticale. Les violations de l'ordre des mots reçoivent des poids élevés (0,9) parce qu'elles peuvent changer le sens ou rendre les phrases non grammaticales. Les insertions de mots de fonction reçoivent des poids plus faibles (0,6-0,7) parce qu'elles produisent une sortie maladroite mais souvent compréhensible.

p15-01.png

Tableau 10: Types de violation Fulfulde avec des exemples.

p15-02.png

Tableau 11 : Types de violations en swahili avec des exemples.

p16-01.png

Tableau 12 : Types de violations en igbo avec des exemples.

p16-02.png

Tableau 13 : Types de violations en luganda avec des exemples.
