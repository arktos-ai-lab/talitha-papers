> Machine translation (fr) of "NGLUEni: Benchmarking and Adapting Pretrained Language Models for Nguni Languages" by Francois Meyer, Haiyue Song, Abhisek Chakrabarty, Jan Buys, Raj Dabre, Hideki Tanaka, https://openreview.net/forum?id=DAirSCt8kO, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NGLUENI : ÉVALUATION COMPARATIVE ET ADAPTATION DES MODÈLES DE LANGAGE PRÉ-ENTRAÎNÉS POUR LES LANGUES NGUNI

Francois Meyer, Haiyue Song, Abhisek Chakrabarty, Jan Buys, Raj Dabre, Hideki Tanaka

**Affiliations**  
Francois Meyer2, Haiyue Song1, Abhisek Chakrabarty1,  
Jan Buys2, Raj Dabre1, Hideki Tanaka1  
1National Institute of Information and Communications Technology (NICT), Kyoto, Japan  
2Department of Computer Science, University of Cape Town, South Africa  
  


## RÉSUMÉ

Les langues nguni comptent plus de 20 millions de locuteurs à domicile en Afrique du Sud. Il y a eu une croissance considérable des ensembles de données pour les langues Nguni, mais aucune analyse de la performance des modèles de TALN pour ces langues n'a été rapportée pour toutes les langues et toutes les tâches. Dans cet article, nous étudions les modèles de langage pré-entraînés pour les 4 langues nguni — isiXhosa, isiZulu, isiNdebele et Siswati. Nous compilons tous les ensembles de données accessibles au public pour la compréhension et la génération du langage naturel, couvrant 6 tâches et 11 ensembles de données. Ce benchmark, que nous appelons NGLUEni, est la première suite d’évaluation centralisée pour les langues Nguni, nous permettant d’évaluer systématiquement les capacités linguistiques Nguni des PLM. En plus d'évaluer les PLM existants, nous développons de nouveaux PLM pour les langues nguni grâce à un réglage fin adaptatif multilingue. Nos modèles, Nguni-XLMR et Nguni-ByT5, surpassent leurs modèles de base et les modèles adaptés à grande échelle, montrant que des gains de performance sont obtenus par une adaptation limitée basée sur un groupe de langues. Nous réalisons également des expériences sur le transfert croisé de langues et la traduction automatique. Nos modèles obtiennent des améliorations notables du transfert interlinguistique dans les langues Nguni à faibles ressources (isiNdebele et Siswati). Pour faciliter l'utilisation future de NGLUEni comme suite d'évaluation standardisée pour les langues Nguni, nous créons un portail Web pour accéder à la collection d'ensembles de données et publier publiquement nos modèles.

## 1 INTRODUCTION

Les modèles de langage pré-entraînés multilingues (PLMs) ont révolutionné le TAL pour les langues peu dotées. Il permet un transfert interlinguistique à partir de langues à ressources élevées, comme le démontrent des modèles tels que mBERT (Devlin et al., 2019), XLM-R (Conneau et al., 2020), mT5 (Xue et al., 2021) et ByT5 (Xue et al., 2022). Les modèles sont désormais pré-entraînés sur plus de 100 langues, reflétant une tendance vers des PLM de plus en plus multilingues. Bien que cela ait sans aucun doute bénéficié aux langues à faibles ressources, il présente également certaines lacunes.

Une limite majeure est l'absence d'évaluation multilingue appropriée. Les travaux récents peuvent entraîner des PLM pour plus de 100 langues, mais ils n'effectuent pas d'évaluation en aval pour toutes ces langues car beaucoup manquent d'ensembles de données suffisants. En conséquence, les véritables capacités en langues peu dotées des PLM multilingues sont inconnues.

p01-01.png

Figure 1 : Nous adaptons XLM-R pour les langues nguni et traçons les gains de performance proportionnels par rapport à Afro-XLMR et XLM-R, en moyenne sur les langues nguni.

Une autre limitation de l'extension des PLM à plus de langues est qu'elle sacrifie des gains plus importants sur des langues individuelles pour des gains sur un plus grand nombre de langues. Alors que des modèles comme XLM-R et ByT5 obtiennent des résultats impressionnants dans de nombreuses langues, les PLM axés sur de plus petits groupes de langues peuvent surpasser les modèles plus multilingues (Alabi et al., 2022; Dabre et al., 2022; Ebrahimi et al., 2022). La stratégie visant à accroître le multilinguisme n’est pas optimale si nous nous concentrons sur l’amélioration des performances pour certaines langues à faibles ressources.

Dans ce travail, nous abordons ces limites des PLM multilingues pour les langues Nguni d'Afrique du Sud - isiXhosa (xh), isiZulu (zu), isiNdebele (nr) et Siswati (ss). Il s'agit d'un groupe de langues apparentées comptant 23,4 millions de locuteurs L1 (Eberhard et al., 2019) (voir le tableau 7 pour les statistiques linguistiques), représentant plus de 43 % de la population d'Afrique du Sud. Elles sont distinctes sur le plan linguistique en ce qu'elles ont des morphologies hautement agglutinantes, ce qui peut nuire au transfert croisé de langues à partir d'autres langues (Wang et al., 2021; Ács, 2019). Alors que isiXhosa et isiZulu ont de plus en plus d’ensembles de données disponibles, isiNdebele et Siswati restent extrêmement faibles en ressources. Cet article est la première étude systématique des PLM multilingues pour les langues Nguni. Nos contributions couvrent la compilation de benchmarks, la modélisation et l'évaluation.

p02-01.png

Tableau 1 : Couverture linguistique de la suite d’évaluation NGLUEni et taille moyenne de l’entraînement par langue.

Nous compilons NGLUEni, un benchmark pour les langues nguni. Il couvre la compréhension du langage naturel (NLU) et la génération de langage naturel (NLG). Pour NLU, nous collectons des ensembles de données accessibles au public, couvrant 4 tâches sur 8 ensembles de données. La situation est plus difficile pour NLG. En dehors de la traduction automatique (TA), le seul jeu de données pour la génération de langage naturel (NLG) en langues nguni est T2X (Meyer & Buys, 2024), un jeu de données data-to-text pour l'isiXhosa. Pour élargir le NLG, nous réutilisons des jeux de données d'articles de presse (Lastrucci et al., 2023 ; Adelani et al., 2023) pour la tâche de génération de titres, ce qui fournit un point de départ pour évaluer les modèles de génération de texte nguni. Le benchmark NGLUEni complet est résumé dans le Tableau 1.

Au-delà de la facilitation de l’évaluation standardisée, l’autre objectif de ce travail est de développer des PLM adaptés spécifiquement aux langues nguni. Pour cela, nous nous tournons vers le réglage fin adaptatif multilingue (Alabi et al., 2022), dans lequel les PLM existants sont soumis à un entraînement continu sur un corpus Nguni uniquement. Pour NLU, nous adaptons XLM-R-large pour produire Nguni-XLMR-large, ce qui améliore les performances moyennes dans les 4 langues Nguni pour toutes les tâches NLU (comme indiqué dans la figure 1). Il réalise des gains allant jusqu'à 5,2 F1% sur la classification de texte. Pour la génération de langage naturel (NLG), nous adaptons ByT5-large pour produire Nguni-ByT5-large, ce qui améliore les performances sur la génération de texte à partir de données et la génération de titres en isiXhosa. Il surpasse ses niveaux de référence sur 7 métriques automatiques, avec des gains BLEU de 2,0 sur la conversion de données en texte. Nous effectuons des expériences supplémentaires sur le transfert trans-lingual et la MT. Nos modèles adaptés Nguni réalisent des gains particulièrement importants dans le transfert trans-lingual vers l'isiNdebele et Siswati.

Adapter les PLM aux langues Nguni améliore les performances sur un ensemble de tâches. Ceci est obtenu par un entraînement continu sur seulement les 4 langues Nguni, ce qui est plus efficace qu'un pré-entraînement à partir de zéro ou un réglage fin adaptatif multilingue sur un ensemble plus large de langues. En résumé, nos contributions sont les suivantes :

Nous compilons NGLUEni, une suite d'évaluation couvrant les tâches de compréhension du langage naturel (NLU) et de génération de langage naturel (NLG) pour évaluer les capacités des modèles de langage pré-entraînés (PLMs) dans les langues nguni. Les ensembles de données NGLUEni sont accessibles via un référentiel centralisé: https://github.com/francois-meyer/nglueni.

Nous adaptons Nguni-XLMR et Nguni-ByT5, qui améliorent les performances en langue nguni. Nous publions publiquement ces modèles adaptés sur Hugging Face.

Nous évaluons nos modèles, leurs PLM de base et les lignes de base existantes basées sur l'adaptation sur NGLUEni, les expériences croisées linguistiques et la traduction automatique.

## 2 TRAVAUX CONNEXES

Benchmarks nguni Plusieurs jeux de données de compréhension du langage naturel (NLU) en langues nguni existent, mais seulement quelques-uns ont été utilisés pour évaluer les PLM (et uniquement pour l'isiXhosa et l'isiZulu). Masakhane a produit des ensembles de données en langue africaine pour le NER (Adelani et al., 2022c), le POS tagging (Dione et al., 2023) et la classification des nouvelles (Adelani et al., 2023). Ces ensembles de données couvrent jusqu'à 20 langues africaines, y compris l'isiXhosa et / ou l'isiZulu. Les articles respectifs comparent également de nombreux PLM multilingues existants sur les ensembles de données. De même, Alabi et al. (2022) évaluent plusieurs PLMs sur leur jeu de données ANTC, une tâche de classification de sujets d'actualité pour 5 langues africaines, y compris l'isiZulu. Sur les ensembles de données ANTC et Masakhane, Afro-XLMR (Alabi et al., 2022) apparaît généralement comme le PLM multilingue le plus fort.

Quelques PLM massivement multilingues (plus de 100 langues) incluent l'isiXhosa ou l'isiZulu dans leur pré-entraînement. Parmi les PLM à codeur seul, XLM-R (Conneau et al., 2020) inclut isiXhosa. Parmi les PLMs de type encodeur-décodeur, mT5 (Xue et al., 2021) et ByT5 (Xue et al., 2022) incluent l'isiXhosa et l'isiZulu. Aucun de ces travaux n’évalue l’une des langues Nguni.

PLM pour les langues africaines AfroLM (Dossou et al., 2022) est entraîné à partir de zéro avec un apprentissage actif sur 23 langues africaines, y compris isiXhosa et isiZulu. Afro-XLMR (Alabi et al., 2022) adapte XLM-R pour 17 langues africaines, y compris isiXhosa et isiZulu. Ils y parviennent grâce à l'ajustement fin adaptatif multilingue, qui consiste à prendre des points de contrôle du modèle et à poursuivre leur pré-entraînement sur un corpus de langues sélectionnées.

Adelani et al. (2022a) utilisent la même approche pour les PLM codeurs-décodeurs, où l'adaptation équivaut à un entraînement continu au débruitage de la portée. Ils adaptent mT5 et ByT5 pour 17 langues africaines, dont l'isiXhosa et l'isiZulu, afin de produire respectivement AfriMT5 et AfriByT5. Leur travail se concentre sur la MT (y compris isiZulu ←→ Anglais), donc ils n'évaluent pas ces modèles sur d'autres tâches de NLG. Dans les expériences de TA, ils constatent que l'adaptation multilingue améliore les performances et qu'AfriByT5 surpasse AfriMT5.

## 3 DONNÉES

Nous collectons des données publiquement disponibles pour l'entraînement et l'évaluation des Nguni PLMs. Certaines des bases de données nécessitent un nettoyage et une division en ensembles d'entraînement/validation/test. Nous préprocessons également des ensembles de données d'articles de presse pour les utiliser pour la génération de titres.

## 3.1 ADAPTATION CORPUS

Pour adapter les PLMs, nous poursuivons leur entraînement de modèle de langage sur un corpus uniquement en nguni, en optimisant leur objectif de pré-entraînement original. Nous créons un corpus Nguni de 260 950 000 jetons en combinant des corpus monolingues accessibles au public pour les 4 langues. Les tailles des corpus monolingues respectifs sont présentées dans la dernière ligne du Tableau 7, qui souligne également que nos modèles adaptés sont les premiers à être entraînés sur l'isiNdebele et le Siswati.

Pour isiXhosa et isiZulu, nous utilisons les données du corpus mC4 (Xue et al., 2021). Ces corpus sont crawlés sur le Web, donc bien que leur grande taille soit bénéfique pour l’apprentissage, cela s’accompagne du coût de données de qualité inférieure (Kreutzer et al., 2022). Pour l’isiNdebele et le Siswati, nous incluons leurs corpus de textes NCHLT (Eiselen & Puttkammer, 2014), qui consistent en des documents gouvernementaux sud-africains, des articles couvrant divers domaines et de la prose.

Le tableau 7 met en évidence le déséquilibre dans la disponibilité des données parmi les langues nguni, avec isiXhosa et isiZulu ayant des corpus beaucoup plus grands que isiNdebele et Siswati. Pour atténuer cela, nous suréchantillonnons les données de l’isiNdebele et du Siswati en utilisant la même distribution d’échantillonnage multinomiale utilisée pour entraîner XLM-R (Conneau et al., 2020) avec α = 0,3.

## 3.2 ÉVALUATION DE LA COMPRÉHENSION DU LANGAGE NATUREL (NLU)

Notre benchmark NLU couvre 4 tâches et 8 ensembles de données. Certains ensembles de données ne couvrent que isiXhosa ou isiZulu, mais pour chaque tâche, nous avons au moins un ensemble de données couvrant les 4 langues, permettant des expériences multilingues. Les ensembles de données SADiLaR et NCHLT sont accessibles au public en tant qu’ensembles de données brutes annotées (non séparées en ensembles d’entraînement et d’évaluation), nous les avons donc divisées en ensembles d’entraînement/valide/test (80%/10%/10%).

La reconnaissance d'entités nommées (NER) Masakha-NER (Adelani et al., 2022c) couvre 20 langues africaines, y compris l'isiXhosa et l'isiZulu. Le texte annoté est extrait d'articles de journaux. SADiLaR NER (Eiselen, 2016a) contient du texte annoté du domaine gouvernemental pour 10 langues sud-africaines, y compris les 4 langues nguni.

L'étiquetage des parties du discours (POS) MasakhaPOS (Dione et al., 2023) couvre 20 langues africaines, dont l'isiXhosa et l'isiZulu, pour lesquelles il contient des articles de presse étiquetés. NLAPOST fait partie d'une collection de textes gouvernementaux annotés dans les 4 langues Nguni (Gaustad & Puttkammer, 2022) et a été utilisé pour une tâche partagée sur l'étiquetage POS Nguni (Pannach et al., 2022).

Les ensembles de données MasakhaNEWS (Adelani et al., 2023) et ANTC (Alabi et al., 2022) sont des ensembles de données de classification de sujets d'actualités respectivement pour 16 et 5 langues africaines. MasakhaNEWS inclut isiXhosa et ANTC inclut isiZulu, dans chaque cas étiquetant des articles de presse dans l'une des 5 catégories possibles (par exemple, sports, politique). NCHLT Genre (Snyman et al., 2011) est une collection d'articles gouvernementaux dans 10 langues sud-africaines. Pour les 4 langues Nguni, chaque article est étiqueté comme l'une des 3 catégories (non-fiction neutre, non-fiction subjective ou non-fiction objective).

Le chunking (Abney, 1992) assigne des mots à des segments multi-mots non récursifs de grandes catégories syntaxiques (par exemple, syntagme nominal, syntagme verbal). C'est un intermédiaire entre POS et les arbres de syntaxe. NCHLT Phrase Chunking (Eiselen, 2016b) est un ensemble de données de textes gouvernementaux annotés en syntagmes pour 10 langues sud-africaines, y compris les 4 langues nguni.

## 3.3 ÉVALUATION DE LA GÉNÉRATION DE LANGAGE NATUREL (NLG)

Les options d'évaluation de Nguni NLG sont limitées à la conversion de données en texte. Pour améliorer la situation, nous adaptons 2 ensembles de données pour la tâche de génération de titres. De plus, nous affinons les modèles pour la MT.

Data-to-text T2X (Meyer & Buys, 2024) est un ensemble de données data-to-text en isiXhosa. Il contient des triples de (sujet, relation, objet) associés à du texte descriptif en isiXhosa, par exemple (France, monnaie, Euro) → "Imali yaseFransi yi-Euro" ("La monnaie de la France est l'Euro"). Il a été construit en traduisant un sous-ensemble de l’ensemble de données WebNLG en anglais (Gardent et coll., 2017). Il s'agit du seul jeu de données de tâches de génération de texte existant pour une langue Nguni.

La génération de titres basés sur des articles peut être encadrée comme une tâche de synthèse de séquence à séquence (Rush et al., 2015). De nombreux ensembles de données existants pour les langues Nguni contiennent des articles de presse, nous en tirons donc parti pour créer des ensembles de données de génération de titres. Les données MasakhaNEWS (Adelani et al., 2023) contiennent des colonnes distinctes pour le texte de l'article et le titre, que nous extrayons pour former des paires texte-titre pour une tâche de génération de titres en isiXhosa.

Vuk'uzenzele (Lastrucci et al., 2023) contient des articles d'actualités gouvernementales dans les 4 langues Nguni. Nous extrayons automatiquement les paires article-titre et supprimons manuellement les exemples mal traités. Les jeux de données sont trop petits pour un affinage (environ 150 exemples par langue), nous ne les utilisons donc que pour évaluer les modèles affinés sur la génération de titres MasakhaNEWS. MasakhaNEWS et Vuk'uzenzele couvrent différents domaines et langues, ce qui permet de tester les performances inter-domaines et zero-shot interlingues.

La traduction automatique (TA) offre, en l'absence de plus de jeux de données de génération de langage naturel (NLG), des opportunités supplémentaires pour évaluer les capacités de génération de texte Nguni. Nous utilisons 2 ensembles de données MT multilingues: la traduction de l’anglais vers les langues Nguni avec l’ensemble de données Autshumato (McKellar & Puttkammer, 2020) et la traduction entre les langues Nguni avec WMT22 (Adelani et al., 2022b).

## 4 MODÈLES

Nous suivons l'ajustement fin adaptatif multilingue d'Alabi et al. (2022), qui adaptent des PLM pour 17 langues africaines. Notre approche est plus restreinte dans son champ linguistique, se concentrant sur les langues Nguni. Comme elles sont apparentées, nous nous attendons à un degré élevé de transfert croisé entre langues pendant l'adaptation. Cela pourrait particulièrement bénéficier aux langues moins bien dotées en ressources que sont l'isiNdebele et le Siswati.

Nous effectuons des expériences pour nos PLM Nguni, leurs PLM originaux non adaptés, ainsi que des variantes qui ont été adaptées pour un ensemble plus large de langues africaines. Cela nous permet de comparer les PLM à différents stades: (1) pas d'adaptation, (2) adapté pour un ensemble diversifié de langues africaines, et (3) adapté pour les langues Nguni.

## 4.1 NLU

## 4.1.1 SYSTÈMES DE RÉFÉRENCE

XLM-R (Conneau et al., 2020) étend la modélisation linguistique masquée (MLM) interlinguistique à 100 langues, y compris l’isiXhosa. Nous adaptons XLM-R-large et utilisons le modèle original comme référence. Nous utilisons également Afro-XLMR-large (Alabi et al., 2022) comme base de référence, qui adapte XLM-R-large pour 17 langues africaines, y compris isiXhosa et isiZulu.

## 4.1.2 NGUNI-XLMR-LARGE

Nous adaptons XLM-R-large pour les langues nguni par le biais d'un apprentissage MLM continu. Nguni-XLMR-large étend la connaissance multilingue de XLM-R-large pour couvrir toutes les langues Nguni. Dans l'apprentissage original de XLM-R, l'isiXhosa représentait une très petite proportion du corpus multilingue. Notre corpus d'adaptation Nguni contient une proportion beaucoup plus importante d'isiXhosa et expose le modèle à isiZulu, isiNdebele et Siswati pour la première fois.

## 4.2 NLG

## 4.2.1 SYSTÈMES DE RÉFÉRENCE

ByT5 (Xue et al., 2022) est un PLM texte-texte pour 101 langues, dont l’isiXhosa et l’isiZulu. Il est entraîné avec l'objectif de dénoisage de span de mT5 (Xue et al., 2021), mais le texte est traité comme une séquence d'octets UTF-8 au lieu de sous-mots. Nous avons choisi d’adapter ByT5 parce qu’il a été démontré qu’il surpasse confortablement les modèles NLG basés sur les sous-mots dans les langues à faibles ressources (Edman et al., 2023; Adelani et al., 2022a). Nous évaluons également Afri-ByT5-base (Adelani et al., 2022a) comme référence, qui adapte ByT5-base pour 17 langues africaines incluant l'isiXhosa et l'isiZulu.

## 4.2.2 NGUNI-BYT5-LARGE

Nous adaptons ByT5-large pour les langues nguni par le biais d'un apprentissage continu de dénoisage de segments. ByT5 inclut l'isiXhosa et l'isiZulu dans ses données d'entraînement, mais ils constituent de très petites proportions de son corpus multilingue. Nguni-ByT5-large s'appuie sur les connaissances en isiXhosa et en isiZulu de ByT5-large et est le premier modèle de langage multilingue texte-à-texte (PLM) entraîné sur des données en isiNdebele et en Siswati.

## 5 CONFIGURATION EXPÉRIMENTALE

Nous utilisons Huggingface Transformers (Wolf et al., 2020) pour adapter XLM-R-large et ByT5-large. Nguni-XLMR-large est adapté pour 600k étapes d'entraînement avec un taux d'apprentissage de 5e-5, pas d'étapes d'échauffement, et une taille de lot de 80. Nguni-ByT5-large est adapté pour 10k étapes d'entraînement avec un taux d'apprentissage de 1e-4, 5k étapes de préchauffage, et une taille de lot de 1024. Les performances de validation se sont stabilisées après le nombre d'étapes d'apprentissage indiqué. Notre entraînement est distribué sur 8 GPU Tesla V100.

## 5.1 NLU

Nous ajustons les modèles sur les jeux de données NLU énumérés dans la section 3.2, en utilisant des scripts d'ajustement provenant de travaux antérieurs lorsqu'ils sont disponibles (Adelani et al., 2022c; Dione et al., 2023; Adelani et al., 2023; Alabi et al., 2022) et en les adaptant pour les jeux de données qui n'ont pas été utilisés auparavant pour l'ajustement (SADiLaR NER, NLAPOST, NHCLT Genre & PC). Nous rapportons les résultats des ensembles de test moyennés sur 5 exécutions de réglage fin. Nos hyperparamètres d'ajustement fin pour la NLU sont spécifiés dans l'annexe B.1.

p06-01.png

Tableau 2 : Performance de test NLU moyennée sur 5 exécutions. Nous incluons nous-mêmes l'écart-type pour l'exécution de réglage fin, mais nous l'omettons pour les résultats tirés d'articles existants (car il n'a pas été rapporté). Pour le NER, la classification et le découpage en syntagmes, nous rapportons la F1 pondérée, tandis que pour le POS, nous rapportons l'exactitude.

Pour évaluer le transfert interlinguistique zero-shot, nous utilisons les 4 ensembles de données qui couvrent les 4 langues Nguni (SADiLaR NER, NLAPOST, NCHLT Genre, NCHLT PC). Pour chaque tâche, nous affinons les modèles sur les ensembles d'entraînement isiXhosa et les évaluons sur les ensembles de test des autres langues. Nous avons choisi d'évaluer le transfert de l'isiXhosa vers les autres langues, car c'est le cas d'utilisation le plus réaliste dans le monde réel. L'isiXhosa est plus souvent présent dans les jeux de données que les autres langues Nguni, donc être capable d'appliquer des modèles entraînés sur l'isiXhosa à d'autres langues serait précieux.

## 5.2 NLG

Nos hyperparamètres de réglage fin pour la NLG sont spécifiés à l'annexe B.2. Nous sommes les premiers à utiliser MasakhaNEWS (Adelani et al., 2023) pour la génération de titres. C'est beaucoup plus difficile que T2X en raison de la nature moins structurée de la tâche et de l'ensemble d'entraînement plus petit, nous exécutons donc une recherche par grille sur plusieurs combinaisons d'hyperparamètres pour trouver des paramètres de réglage fin optimaux.

Expériences interlingues Les jeux de données Vuk'uzenzele (Lastrucci et al., 2023) sont trop petits pour être divisés en ensembles d'entraînement/test, donc au lieu de les utiliser pour le réglage fin et l'évaluation, nous utilisons les jeux de données complets comme ensembles d'évaluation. Nous évaluons notre modèle final de génération de titres MasakhaNEWS. MasakhaNEWS ne couvre que l'isiXhosa, tandis que Vuk'uzenzele couvre les 4 langues Nguni. Par conséquent, nous présentons les résultats sur Vuk'uzenzele comme des expériences cross-domaines et cross-linguistiques. Il teste la capacité de nos modèles à généraliser leurs capacités de génération de titres au domaine inédit de Vuk'uzenzele (articles de presse du gouvernement). Avec les parties isiZulu, isiNdebele et Siswati de Vuk'uzenzele, il teste également le transfert interlinguistique depuis isiXhosa.

p07-01.png

Tableau 3 : Performance de test en compréhension du langage naturel (NLU) interlingue zero-shot après ajustement fin sur l'isiXhosa et évaluation sur l'isiZulu, l'isiNdebele et le Siswati. Les résultats sont moyennés sur 5 exécutions (± écart-type). Pour la reconnaissance d'entités nommées (NER), la classification et le découpage en syntagmes, nous rapportons le F1 pondéré, tandis que pour l'étiquetage grammatical (POS) nous rapportons l'exactitude.

p07-02.png

Figure 2: Amélioration du transfert cross-lingual zero-shot (xh → zu, nr, ss) après adaptation. La figure (a) compare l'amélioration d'Afro-XLMR-large et de Nguni-XLMR-large par rapport à XLM-R-large, moyennée sur les 4 tâches du tableau 3.La figure (b) montre comment chrF++ change pour la génération de titres Vuk'uzenzele après avoir adapté ByT5-base à Afri-ByT5-base et ByT5-large à Nguni-ByT5-large.

Comme tâche supplémentaire de génération de texte, nous peaufinons nos modèles NLG sur MT. Nous peaufinons chaque modèle deux fois - sur la traduction multilingue de l'anglais vers (isiZulu, isiNdebele, Siswati) et dans toutes les directions entre (isiXhosa, isiZulu, Siswati).

## 6 RÉSULTATS

Nous rapportons les résultats de nos expériences de réglage fin dans les Tableaux 2 à 6 et traçons les améliorations obtenues par adaptation dans les Figures 1 et 2.

## 6.1 NLU

Le tableau 2 présente tous les résultats du NLU. Dans la plupart des cas, Nguni-XLMR surpasse Afro-XLMR, qui à son tour surpasse XLM-R. Ceci est vrai pour les scores moyens des tâches dans toutes les langues Nguni, comme le montre la figure 1. Nguni-XLMR fonctionne bien sur NER, surpassant les deux lignes de base dans tous les cas sauf un. L’étiquetage POS enregistre des gains plus faibles, XLM-R atteignant déjà des précisions qui surpassent les meilleurs modèles NLAPOST2021 (Pannach et al., 2022). Les résultats de classification varient entre les ensembles de données. Nguni-XLMR réalise ses gains les plus importants sur MasakhaneNEWS et ANTC (il surpasse Afro-XLMR de 5,2 points de pourcentage sur ANTC). Les ensembles de données de classification de genre NCHLT sont considérablement plus faciles, donc XLM-R est compétitif. Le chunking en syntagmes voit le plus grand gain de performance moyen de toutes les tâches, ce qui suggère à nouveau que les tâches plus difficiles (le chunking en syntagmes se situe quelque part entre l'étiquetage morpho-syntaxique et l'analyse syntaxique) bénéficient davantage de l'adaptation.

Afro-XLMR surpasse XLM-R dans les 4 langues Nguni, même s'il n'est adapté que pour l'isiXhosa et l'isiZulu. Cependant, le fait que Nguni-XLMR surpasse Afro-XLMR montre qu'il y a une interférence négative substantielle (Wang et al., 2020) des autres langues dans le corpus d'adaptation d'Afro-XLMR. Nguni-XLMR permet un transfert interlinguistique entre les langues Nguni sans interférence de langues supplémentaires.

p08-01.png

Tableau 4 : Performances de test sur les tâches NLG isiXhosa (conversion de données T2X en texte et génération de titres MasakhaNEWS), mesurées selon différentes mesures automatiques.

p08-02.png

Tableau 5 : Performances du test de génération de titres zero-shot après un réglage fin sur isiXhosa MasakhaneNEWS et une évaluation sur Vuk'uzenzele dans les 4 langues Nguni.

Le Tableau 3 montre les résultats de nos expériences de compréhension du langage naturel (NLU) en cross-lingual zero-shot. Nguni-XLMR obtient les meilleurs scores dans tous les cas sauf un, démontrant des capacités de transfert multilingue efficaces sur toutes les tâches NLU. Pour comparer les capacités de transfert entre les 3 langues cibles, nous traçons l'amélioration relative d'Afro-XLMR et de Nguni-XLMR par rapport à XLM-R, en moyenne sur toutes les tâches, dans la Figure 2(a).

Les modèles adaptés améliorent grandement le transfert vers l'isiNdebele et le Siswati, avec Nguni-XLMR améliorant les scores de test en zéro-shot dans les deux langues de plus de 20 %. Nguni-XLMR observe des gains plus importants que Afro-XLMR, ce qui peut être attribué à l'inclusion de l'isiNdebele et du Siswati dans son corpus d'adaptation. L'inclusion de (bien que petites) quantités de texte de ces langues s'avère meilleure pour induire un transfert croisé entre langues que l'adaptation plus multilingue de Afro-XLMR, qui couvre plus de langues mais exclut l'isiNdebele et le Siswati.

## 6.2 NLG

Le tableau 4 présente les résultats de la NLG isiXhosa. Pour les deux tâches, Nguni-ByT5-large surpasse tous les modèles de référence sur les 7 métriques. Sur T2X, les gains sont substantiels, avec des gains de 2,0 points BLEU par rapport à la deuxième meilleure base de référence. La génération de titres pour MasakhaneNEWS est une tâche plus difficile que T2X, donc les métriques sont beaucoup plus basses. Dans ce cas, les métriques basées sur les caractères chrF et chrF++ sont plus informatives que BLEU, car elles mesurent le chevauchement au niveau des sous-mots, ce qui est plus pertinent pour les langues nguni agglutinantes. Nguni-ByT5-large surpasse tous les modèles de référence sur ces métriques et atteint des scores chrF++ comparables à ceux des systèmes de traduction automatique (MT) de pointe pour certaines langues africaines à ressources limitées (Team et al., 2022).

La variante de base de ByT5 surpasse la variante large sur les deux tâches. Nous avons effectué un réglage hyperparamétrique séparé pour tous les modèles, nous ne pensons donc pas que cela soit dû à des hyperparamètres sous-optimaux. Il est possible que les grands modèles soient trop adaptés aux petits ensembles d'entraînement. En comparant Afri-ByT5-base et Nguni-ByT5-large à leurs PLMs de base, nous constatons que l'adaptation Nguni-only conduit à de plus grandes augmentations de performance (proportionnellement et en termes absolus). Nguni-ByT5-large pourrait être plus inefficace que Afri-ByT5-base en termes de taille de modèle, mais il nécessite un corpus d'adaptation plus petit pour atteindre une performance supérieure.

p09-01.png

Tableau 6 : Performance de l'ensemble de test de TA des PLM après réglage fin pour la TA multilingue. Le soulignement indique les meilleurs scores, tandis que le gras indique les scores dont les différences par rapport aux meilleurs ne sont pas statistiquement significatives (basé sur des tests de rééchantillonnage bootstrap appariés avec une p-valeur de 0,05).

Le Tableau 5 évalue nos modèles de génération de titres MasakhaneNEWS isiXhosa sur Vuk'uzenzele. Quant à MasakhaneNEWS, les métriques sont assez basses. Toutefois, étant donné le manque d'ensembles de données NLG existants pour les langues Nguni, ces résultats doivent être considérés comme une première étape vers l'évaluation de la génération de texte Nguni interlinguistique.

L'adaptation ne permet pas d'améliorer les performances pour l'isiXhosa et l'isiZulu, puisque ByT5-large est le meilleur modèle pour ces langues. Cependant, pour les langues non couvertes par les modèles de base (isiNdebele et Siswati), l'adaptation améliore le transfert. Nguni-ByT5-large surpasse toutes les lignes de base sur ces langues. La figure 2(b) montre les gains proportionnels obtenus par les modèles adaptés par rapport à leurs modèles de base respectifs. Les résultats sont similaires aux résultats de la NLU dans la figure 2 (a), sauf que le transfert de NLG vers isiZulu se dégrade réellement après l'adaptation, peut-être parce que certaines des capacités de transfert qui émergent d'une plus grande multilinguisme sont perdues. Nguni-ByT5-large améliore le transfert croisé-linguistique vers l'isiNdebele et le Siswati (surtout ce dernier), plus que Afri-ByT5-base. Cela réitère les résultats de nos expériences de NLU interlinguistiques, qui ont montré que l'adaptation Nguni-only conduit à un meilleur transfert interlinguistique vers les langues Nguni à faibles ressources qu'une adaptation à plus grande échelle.

Le tableau 6 contient les résultats de MT pour 2 points de contrôle affinés par modèle NLG. L'un est ajusté pour traduire dans les 3 directions listées pour Autshumato, tandis qu'un autre est ajusté dans celles listées pour WMT22/FLORES. Nous effectuons un rééchantillonnage bootstrap apparié (Koehn, 2004) pour tester la signification statistique. Nguni-ByT5-large obtient les meilleurs scores d'évaluation pour la plupart des directions de traduction, bien que dans tous les cas sauf 2 ses améliorations ne soient pas statistiquement significatives par rapport à ByT5-large. Cependant, les gains réalisés par Nguni-ByT5-large dans toutes les langues indiquent une plus grande cohérence dans ses capacités de traduction. Afri-ByT5-base améliore principalement ByT5-base, mais les grandes variantes surpassent confortablement les deux.

## 7 CONCLUSION

Cet article est la première étude complète des PLM pour les langues Nguni. Il fournit un aperçu détaillé du paysage dominant dans les ensembles de données et la modélisation. Globalement, l'état des lieux concernant les PLM pour les langues nguni s'est considérablement amélioré ces dernières années. Néanmoins, il reste un grand écart entre les capacités des PLM dans les langues Nguni, par rapport aux langues à ressources élevées. Nguni-XLMR et Nguni-ByT5 montrent que cela peut être partiellement résolu grâce à des techniques simples comme le réglage fin adaptatif multilingue. De plus, nous espérons que notre benchmark NGLUEni sera utilisé par les chercheurs futurs pour standardiser l'évaluation des PLM nguni. Cela pourrait faciliter une évaluation plus précise des véritables capacités en langue nguni des PLM, un sujet qui présente des défis considérables dans la littérature existante.

## REMERCIEMENTS

Ce travail a été réalisé lors du stage de recherche de François Meyer à l'Institut National des Technologies de l'Information et de la Communication (NICT) à Kyoto, au Japon. Francois Meyer a également été soutenu par l'Institut Hasso Plattner pour l'ingénierie numérique, par le biais de l'école de recherche HPI à l'Université de Cape Town. Ce travail a également été soutenu en partie par la Fondation nationale de recherche d'Afrique du Sud (n° de subvention: 129850).

## Notes

1 https://huggingface.co/nict-astrec-att/nguni-xlmr-large

2 https://huggingface.co/nict-astrec-att/nguni-byt5-large

3 https://www.masakhane.io/

## RÉFÉRENCES

Steven P. Abney. Parsing By Chunks, pp. 257–278. Springer Netherlands, Dordrecht, 1992.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, July 2022a. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

David Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussà, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. Findings of the WMT'22 shared task on large-scale machine translation evaluation for African languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pp. 773–800, Abu Dhabi, United Arab Emirates (Hybrid), December 2022b. Association for Computational Linguistics. URL https://aclanthology.org/2022.wmt-1.72.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pp. 4488–4508, Abu Dhabi, United Arab Emirates, December 2022c. Association for Computational Linguistics. doi: 10.18653/v1/2022.emnlp-main.298. URL https://aclanthology.org/2022.emnlp-main.298.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-Azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Shamsuddeen Hassan Muhammad, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Rabiu Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Ussen Abre Kimanuka, Kanda Patrick Tshinu, Thina Diko, Siyanda Nxakama, Abdulmejid Tuni Johar, Sinodos Gebre, Muhidin Mohamed, S. A. Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, and Pontus Stenetorp. Masakhanews: News topic classification for african languages. 2023.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440–8451, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.747. URL https://aclanthology.org/2020.acl-main.747.

Raj Dabre, Himani Shrotriya, Anoop Kunchukuttan, Ratish Puduppully, Mitesh Khapra, and Pratyush Kumar. IndicBART: A pre-trained model for indic natural language generation. In Findings of the Association for Computational Linguistics: ACL 2022, pp. 1849–1863, Dublin, Ireland, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.findings-acl. 145. URL https://aclanthology.org/2022.findings-acl.145.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://aclanthology.org/N19-1423.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 10883–10900, Toronto, Canada, July 2023. Association for Computational Linguistics. doi: 10.18653/v1/2023.acl-long.609. URL https://aclanthology.org/2023.acl-long.609.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pp. 52–64, Abu Dhabi, United Arab Emirates (Hybrid), December 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.sustainlp-1.11. URL https://aclanthology.org/2022.sustainlp-1.11.

David M. Eberhard, Gary F. Simons, and Charles D. Fenning. Ethnologue. 2019.

Abteen Ebrahimi, Manuel Mager, Arturo Oncevay, Vishrav Chaudhary, Luis Chiruzzo, Angela Fan, John Ortega, Ricardo Ramos, Annette Rios, Ivan Vladimir Meza Ruiz, Gustavo Giménez-Lugo, Elisabeth Mager, Graham Neubig, Alexis Palmer, Rolando Coto-Solano, Thang Vu, and Katharina Kann. AmericasNLI: Evaluating zero-shot natural language understanding of pretrained multilingual models in truly low-resource languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 6279–6299, Dublin, Ireland, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.acl-long. 435. URL https://aclanthology.org/2022.acl-long.435.

Lukas Edman, Gabriele Sarti, Antonio Toral, Gertjan van Noord, and Arianna Bisazza. Are character-level translations worth the wait? comparing character- and subword-level models for machine translation, 2023.

Roald Eiselen. Government domain named entity recognition for South African languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pp. 3344–3348, Portorož, Slovenia, May 2016a. European Language Resources Association (ELRA). URL https://aclanthology.org/L16-1533.

Roald Eiselen. South African language resources: Phrase chunking. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pp. 689–693, Portorož, Slovenia, May 2016b. European Language Resources Association (ELRA). URL https://aclanthology.org/L16-1109.

Roald Eiselen and Martin Puttkammer. Developing text resources for ten South African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pp. 3698–3703, Reykjavik, Iceland, May 2014. European Language Resources Association (ELRA). URL http://www.lrec-conf.org/proceedings/lrec2014/pdf/1151_Paper.pdf.

Claire Gardent, Anastasia Shimorina, Shashi Narayan, and Laura Perez-Beltrachini. Creating training corpora for NLG micro-planners. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 179–188, Vancouver, Canada, July 2017. Association for Computational Linguistics. doi: 10.18653/v1/P17-1017. URL https://aclanthology.org/P17-1017.

Tanja Gaustad and Martin J. Puttkammer. Linguistically annotated dataset for four official south african languages with a conjunctive orthography: Isindebele, isixhosa, isizulu, and siswati. Data in Brief, 41, 2022.

Philipp Koehn. Statistical significance tests for machine translation evaluation. In Proceedings of the 2004 Conference on Empirical Methods in Natural Language Processing, pp. 388–395, Barcelona, Spain, July 2004. Association for Computational Linguistics. URL https://aclanthology.org/W04-3250.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72, 2022. doi: 10.1162/tacl a 00447. URL https://aclanthology.org/2022.tacl-1.4.

Taku Kudo. Subword regularization: Improving neural network translation models with multiple subword candidates. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 66–75, Melbourne, Australia, July 2018. Association for Computational Linguistics. doi: 10.18653/v1/P18-1007. URL https://aclanthology.org/P18-1007.

Richard Lastrucci, Jenalea Rajab, Matimba Shingange, Daniel Njini, and Vukosi Marivate. Preparing the vuk'uzenzele and ZA-gov-multilingual South African multilingual corpora. In Proceedings of the Fourth workshop on Resources for African Indigenous Languages (RAIL 2023), pp. 18–25, Dubrovnik, Croatia, May 2023. Association for Computational Linguistics. URL https://aclanthology.org/2023.rail-1.3.

Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. In ICLR, 2019. URL https://openreview.net/forum?id=Bkg6RiCqY7.

Cindy McKellar and Martin Puttkammer. Dataset for comparable evaluation of machine translation between 11 south african languages. Data in Brief, 29:105146, 04 2020. doi: 10.1016/j.dib.2020. 105146.

Francois Meyer and Jan Buys. Triples-to-isixhosa (t2x): Addressing the challenges of low-resource agglutinative data-to-text generation, 2024.

Franziska Pannach, Francois Meyer, Edgar Jembere, and Sibonelo Zamokuhle Dlamini. Nlapost2021 1st shared task on part-of-speech tagging for nguni languages. Journal of the Digital Humanities Association of Southern Africa, 3(01), Feb. 2022. doi: 10.55492/dhasa.v3i01.3865. URL https://upjournals.up.ac.za/index.php/dhasa/article/view/3865.

Alexander M. Rush, Sumit Chopra, and Jason Weston. A neural attention model for abstractive sentence summarization. In Proceedings of the 2015 Conference on Empirical Methods in Natural Language Processing, pp. 379–389, Lisbon, Portugal, September 2015. Association for Computational Linguistics. doi: 10.18653/v1/D15-1044. URL https://aclanthology.org/D15-1044.

Noam Shazeer and Mitchell Stern. Adafactor: Adaptive learning rates with sublinear memory cost. In Jennifer G. Dy and Andreas Krause (eds.), Proceedings of the 35th International Conference on Machine Learning, ICML 2018, Stockholmsmässan, Stockholm, Sweden, July 10-15, 2018, volume 80 of Proceedings of Machine Learning Research, pp. 4603–4611. PMLR, 2018. URL http://proceedings.mlr.press/v80/shazeer18a.html.

Dirk Snyman, Gerhard Van Huyssteen, and Walter Daelemas. Cross-lingual genre classification for closely related languages. In Proceedings of the 2011 Conference of the Pattern Recognition Association of South Africa, 2011.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation, 2022.

Xinyi Wang, Sebastian Ruder, and Graham Neubig. Multi-view subword regularization. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 473–482, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.40. URL https://aclanthology.org/2021.naacl-main.40.

Zirui Wang, Zachary C. Lipton, and Yulia Tsvetkov. On negative interference in multilingual models: Findings and a meta-learning treatment. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 4438–4450, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-main.359. URL https://aclanthology.org/2020.emnlp-main.359.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 38–45, Online, October 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-demos.6. URL https://aclanthology.org/2020.emnlp-demos.6.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 483–498, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.41. URL https://aclanthology.org/2021.naacl-main.41.

Linting Xue, Aditya Barua, Noah Constant, Rami Al-Rfou, Sharan Narang, Mihir Kale, Adam Roberts, and Colin Raffel. ByT5: Towards a token-free future with pre-trained byte-to-byte models. Transactions of the Association for Computational Linguistics, 10:291–306, 2022. doi: 10.1162/tacl a 00461. URL https://aclanthology.org/2022.tacl-1.17.

Judit Ács. Exploring bert's vocabulary., 2019. URL http://juditacs.github.io/2019/02/19/bert-tokenization-stats.html.

## A TAILLES DES PLM

Nguni-XLMR-large adapte directement XLM-R-large, il partage donc sa taille de modèle (355M paramètres - 24 couches, taille cachée 1024, taille cachée feed-forward 4096, 16 têtes) et son vocabulaire de 250k sous-mots construit avec ULM Kudo (2018).

Nguni-ByT5-large a la même taille de paramètre que ByT5-large (1.23B - 36 couches encodeur, 12 couches décodeur, taille cachée 1536, taille cachée feed-forward 3840, 16 têtes) et le même vocabulaire de 256 valeurs d'octets possibles.

## B. DÉTAILS DU RÉGLAGE FIN

## B.1 NLU

Nous avons affiné tous nos modèles avec l'optimiseur AdamW (Loshchilov & Hutter, 2019) pendant 20 époques en utilisant un taux d'apprentissage de 5e-5 (sauf pour la classification, où nous avons utilisé un taux d'apprentissage de 2e-5), et sans étapes de préchauffage. Nous avons initialement utilisé une taille de lot de 32 pour toutes les tâches, mais cela a conduit à un entraînement instable dans certains ensembles de données déséquilibrés (le modèle classerait tous les exemples dans la classe majoritaire). Dans les cas où cela a été observé, nous avons utilisé une plus grande taille de lot (128) pour un entraînement plus stable.

## B.2 NLG

Nous affinons les modèles NLG sur T2X jusqu'à ce que la perte de validation augmente, ce qui est avant 5 époques pour tous les modèles. Nous utilisons l'optimiseur Adafactor (Shazeer & Stern, 2018) avec un taux d'apprentissage de 1e-4, sans préchauffage et une taille de lot de 4.

Pour la génération de titres MasakhaNEWS (Adelani et al., 2023), nous affinons les modèles avec Adafactor et sans préchauffage, avec une recherche en grille sur les taux d'apprentissage {1e-2, 1e-3, 1e-4} et les tailles de lot {2, 4, 8}. La performance de validation culmine à un taux d'apprentissage de 1e-3 et une taille de lot de 2.

Pour nos expériences de MT, nous suivons les hyperparamètres d'Adelani et al (2022a), en utilisant un taux d'apprentissage de 1e-5, un déclin linéaire, aucune étape d'échauffement, une taille de lot de 16 et un entraînement pour 3 époques du corpus d'entraînement. Chaque phrase source est concaténée avec un préfixe décrivant la direction de la traduction, par exemple "Translate English to Xhosa" pendant l'entraînement et les tests.

p14-01.png

Tableau 7 : Statistiques des locuteurs par langue et tailles de corpus par langue pour différents PLMs.
