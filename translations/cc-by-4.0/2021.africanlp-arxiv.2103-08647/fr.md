> Machine translation (fr) of "The Effect of Domain and Diacritics in Yorùbá-English Neural Machine Translation" by David Ifeoluwa Adelani, Dana Ruiter, Jesujoba O. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Awokoya, Cristina España-Bonet, https://arxiv.org/abs/2103.08647, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## L'effet du domaine et des diacritiques dans la traduction automatique neuronale Yorùbá-Anglais

David Ifeoluwa Adelani, Dana Ruiter, Jesujoba O. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Awokoya, Cristina España-Bonet

**Affiliations**  
David Ifeoluwa Adelani∗  
  
Spoken Language Systems Group (LSV), Saarland University, Germany & Masakhane NLP  
Dana Ruiter∗  
  
Spoken Language Systems Group (LSV), Saarland University, Germany  
Jesujoba O. Alabi∗  
  
Max Planck Institute for Informatics, Saarbrücken, Germany & Masakhane NLP  
Damilola Adebonojo  
  
Alamoja Yoruba & Masakhane NLP  
Adesina Ayeni  
  
Yobamoodua Cultural Heritage (YMCH)  
Mofe Adeyemi  
  
Defence Space Administration, Abuja, Nigeria & Masakhane NLP  
Ayodele Awokoya  
  
University of Ibadan, Nigeria & Masakhane NLP  
Cristina España-Bonet  
  
DFKI GmbH, Saarland Informatics Campus, Saarbrücken, Germany

## Résumé

La traduction automatique (TA) massivement multilingue a montré des capacités impressionnantes, y compris la traduction zero-shot et few-shot entre des paires de langues peu dotées. Cependant, ces modèles sont souvent évalués sur des langues bien dotées en ressources avec l'hypothèse qu'ils se généralisent aux langues peu dotées en ressources. La difficulté d’évaluer les modèles de MT sur des paires à faibles ressources est souvent due au manque d’ensembles de données d’évaluation standardisés. Dans cet article, nous présentons MENYO-20k, le premier corpus parallèle multi-domaines mettant un accent particulier sur une orthographe propre pour le yorùbá-anglais, avec des partitions entraînement-test standardisées pour l'évaluation comparative. Nous fournissons plusieurs benchmarks de TA neuronale et les comparons aux performances de modèles de TA pré-entraînés populaires (massivement multilingues) à la fois pour l'ensemble de test hétérogène et ses sous-domaines. Puisque ces modèles pré-entraînés utilisent d'énormes quantités de données de qualité incertaine, nous analysons également l'effet des diacritiques, une caractéristique majeure du Yorùbá, dans les données d'entraînement. Nous investiguons comment et quand cette condition d'entraînement affecte la qualité finale et l'intelligibilité d'une traduction. Nos modèles surpassent les modèles massivement multilingues tels que Google (+8,7 BLEU) et Facebook M2M (+9,1 BLEU) lors de la traduction vers le Yorùbá, établissant un banc d'essai de haute qualité pour les recherches futures.

## 1 Introduction

La traduction automatique neuronale (NMT) atteint des performances de haute qualité lorsque de grandes quantités de phrases parallèles sont disponibles (Barrault et al., 2020). De grands corpus parallèles et librement disponibles existent pour un petit nombre de paires et de domaines à ressources élevées. Cependant, pour les langues à faibles ressources comme le Yorùbá (yo), on ne peut trouver que quelques milliers de phrases parallèles en ligne. Dans le meilleur des cas, c'est-à-dire lorsqu'il existe une certaine quantité de données parallèles, on peut utiliser la Bible — la Bible est la ressource la plus disponible pour les langues peu dotées (Resnik et al., 1999) — et JW300 (Agić et Vulić, 2019). Notez que les deux corpus appartiennent au domaine religieux et qu'ils ne se généralisent pas bien aux domaines populaires tels que l'actualité et les conversations quotidiennes.

Dans cet article, nous abordons ce problème pour la paire de langues yorùbá-anglais (yo–en) en créant un jeu de données parallèles multi-domaines, MENYO-20k, que nous mettons à disposition du public sous licence CC BY-NC 4.0. Il s'agit d'un ensemble de données hétérogène qui comprend des textes obtenus à partir d'articles de presse, de conférences TED, de transcriptions de films et de radio, de textes scientifiques et technologiques, ainsi que d'autres courts articles sélectionnés sur le web et traduits par des traducteurs professionnels. Sur la base de la division résultante des ensembles d'entraînement-développement-test, nous fournissons un benchmark pour la tâche de traduction yo-en pour les recherches futures sur cette paire de langues. Cela nous permet d'évaluer correctement la généralisation des modèles de traduction automatique (MT) entraînés sur JW300 et la Bible sur de nouveaux domaines. Nous explorons ensuite des approches d'apprentissage par transfert qui peuvent utiliser quelques milliers de paires de phrases pour l'adaptation de domaine. Enfin, nous analysons l'effet des diacritiques yorùbá sur la qualité de traduction des modèles de TA pré-entraînés, en discutant en détail comment cela affecte la compréhension du texte traduit, en particulier dans la direction en-yo. Nous montrons l'avantage de la restauration automatique des diacritiques pour résoudre le problème des diacritiques bruités.

## 2 La langue Yorùbá

La langue Yorùbá est la troisième langue la plus parlée en Afrique, et elle est originaire du sud-ouest du Nigeria et de la République du Bénin. C'est l'une des langues nationales au Nigeria, au Bénin et au Togo, et elle est parlée à travers les régions de l'Afrique de l'Ouest. La langue appartient à la famille Niger-Congo et est parlée par plus de 40 millions de locuteurs natifs (Eberhard et al., 2019).

Le yorùbá compte 25 lettres sans les caractères latins c, q, v, x et z, et avec les caractères supplémentaires ẹ, gb, ṣ et ọ. Le Yorùbá est une langue tonale avec trois tons: bas, moyen et haut. Ces tons sont représentés respectivement par l'accent grave (par exemple "à "), le macron optionnel (par exemple "ā") et l'accent aigu (par exemple "á"). Ces tons sont appliqués sur les voyelles et les nasales syllabiques, mais le ton moyen est généralement ignoré dans les écrits. Les informations sur les tons et les points souscrits sont importantes pour la prononciation correcte des mots. Souvent, les articles écrits en ligne, y compris les articles de presse tels que la BBC ignorent les signes diacritiques. Ignorer les signes diacritiques rend difficile l'identification ou la prononciation des mots, sauf lorsqu'ils sont intégrés dans le contexte. Par exemple, èdè (langue), edé (écrevisse), ẹdẹ (une ville du Nigeria), ẹ̀dẹ (piège) et ẹ̀dẹ̀ (balcon) seront tous transposés en ede sans diacritique.

La traduction automatique pourrait apprendre à désambiguïser le sens des mots et générer un anglais correct même avec du Yorùbá non diacrité. Cependant, on ne peut pas générer un Yorùbá correct si les données d'apprentissage ne sont pas diacritées. Un des objectifs de notre travail est de construire un corpus avec une diacritisation correcte et complète dans plusieurs domaines.

## 3 MENYO-20k

La collecte d’ensembles de données a été motivée par l’incapacité des modèles de traduction automatique entraînés sur JW300 à généraliser à de nouveaux domaines (∀ et al., 2020). Bien que ∀ et al. (2020) aient évalué cela pour le yorùbá avec des scores BLEU étonnamment élevés, l'évaluation a été réalisée sur très peu d'exemples des domaines COVID-19 et TED Talks, avec respectivement 39 et 80 phrases. Inspiré par l’ensemble de données FLoRes pour le népalais et le cinghalais (Guzmán et al., 2019), nous créons un ensemble de test de haute qualité pour Yorùbá-anglais avec quelques milliers de phrases dans différents domaines pour vérifier la qualité des modèles de TA industriels, des modèles de TA pré-entraînés et des modèles de TA basés sur des corpus populaires tels que JW300 et la Bible.

p03-patch01.png

Tableau 1 : À gauche : Collecte des données. À droite : Domaines de MENYO-20k et divisions d'entraînement, de développement et de test (haut) ; chiffres pour les corpus standards utilisés dans ce travail (bas).

## 3.1 Collecte des ensembles de données pour MENYO-20k

Le tableau 1 résume les textes recueillis, leur source, la langue originale des textes et le nombre de phrases de chaque source. Nous avons recueilli à la fois des corpus parallèles disponibles gratuitement sur le Web (par exemple JW News) et des corpus monolingues que nous sommes intéressés à traduire (par exemple les conférences TED) pour construire le corpus MENYO-20k. Le JW News diffère du JW300 puisqu'ils contiennent uniquement des rapports d'actualité, et nous avons vérifié manuellement qu'ils ne figurent pas dans le JW300. Quelques phrases ont été fournies par des traducteurs professionnels, telles que les "textes courts" dans le Tableau 1. Notre curation a suivi deux étapes : (1) la traduction des textes monolingues extraits du web par des traducteurs professionnels ; (2) la vérification de la traduction, de l'orthographe et des diacritiques pour les textes parallèles obtenus en ligne et traduits. Les textes provenant du web jugés de grande qualité par les locuteurs natifs ont été vérifiés une fois, les autres deux fois. La vérification de la traduction et des signes diacritiques a été effectuée par des traducteurs professionnels et des bénévoles qui sont des locuteurs natifs.

Le tableau 1 à droite (en haut) résume les chiffres pour l'ensemble de données MENYO-20k avec 20 100 phrases parallèles réparties en 10 070 phrases d'entraînement, 3 397 phrases de développement et 6 633 phrases de test. La partition de test contient 6 domaines, 3 d'entre eux ont plus de 1000 phrases et peuvent être utilisés comme ensembles de test de domaine par eux-mêmes.

## 3.2 Autres corpus pour le yorùbá et l'anglais

Corpus parallèles Pour nos expériences, nous utilisons deux corpus parallèles largement disponibles dans le domaine de la religion, Bible et JW300 (Tableau 1, bas). La version parallèle de la Bible n'est pas disponible, nous alignons donc les versets de la New International Version (NIV) pour l'anglais et de la version de la Bible Society of Nigeria (BSN) pour le Yorùbá. Après avoir aligné les versets, nous obtenons 30 760 phrases parallèles. En outre, nous téléchargeons le corpus parallèle JW300 qui est disponible pour une grande variété de paires de langues à faibles ressources. Il contient des corpus parallèles de l'anglais vers 343 langues contenant des textes liés à la religion. Du corpus JW300, nous obtenons 459 871 paires de phrases déjà tokenisées avec Polyglot (Al-Rfou, 2015).

p04-01.png

Figure 1 : En haut : Perplexités du modèle de langage KenLM 5-gram appris sur différents corpus d'entraînement et testé sur des sous-ensembles de MENYO-20k pour l'anglais (à gauche) et le Yorùbá (à droite) respectivement. En bas : Couverture du vocabulaire (%) de différents sous-ensembles de l'ensemble de test MENYO-20k par ensembles d'entraînement pour l'anglais (à gauche) et le Yorùbá (à droite).

Corpus monolingues Nous utilisons des données monolingues supplémentaires pour entraîner le modèle de TA semi-supervisé en utilisant la rétro-traduction. Les textes monolingues Yorùbá proviennent du corpus d'embedding Yorùbá (Alabi et al., 2020), d'un livre supplémentaire ("Ojowu") avec l'autorisation de l'auteur, JW300-yo, et Bible-yo. Nous n'utilisons que les textes Yorùbá correctement diacritisés. Afin de maintenir des sujets proches dans les corpus monolingues Yorùbá et anglais, nous choisissons deux sites d'actualités nigérians (The Punch Newspaper et Voice of Nigeria) pour le corpus monolingue anglais. Les nouvelles extraites couvraient des catégories telles que la politique, les affaires, le sport et le divertissement. Au total, nous recueillons 475 763 phrases monolingues du site Web.

## 3.3 Analyse du domaine des ensembles de données

MENYO-20k est, intentionnellement, hautement hétérogène. Dans cette section, nous analysons les différences et comment ses (sous-)domaines s'écartent des caractéristiques des corpus yorùbá-anglais couramment utilisés pour la TA.

Caractériser le domaine d'un ensemble de données est une tâche difficile. Certaines métriques précédemment utilisées nécessitent soit de grands corpus, soit un vocabulaire caractéristique du domaine (Beyer et al., 2020 ; España-Bonet et al., 2020). Ici, nous ne disposons pas de ces ressources et nous rapportons le chevauchement de vocabulaire entre les ensembles d'entraînement et de test et la perplexité observée dans les ensembles de test lorsqu'un modèle de langage (ML) est entraîné sur les corpus d'entraînement de TA.

Afin d'estimer les perplexités, nous entraînons un modèle de langage d'ordre 5 avec KenLM (Heafield, 2011) sur chacun des 3 sous-ensembles de données d'entraînement: JW300 (nommé C2 en abrégé dans les tableaux), JW300+Bible (C3), JW300+Bible+MENYO-20k (C4). À la suite des pipelines de traitement standard NMT (voir sous-section 4.2), nous effectuons le codage par paire d'octets (BPE) (Sennrich et al., 2016) sur les corpus pour éviter un grand nombre de jetons hors-vocabulaire qui, pour les petits corpus, pourraient modifier les probabilités LM. Pour chacun des modèles de langage résultants, nous évaluons leur perplexité moyenne sur les différents domaines de l'ensemble de test pour évaluer les différences de domaine compositionnel (Figure 1, haut). Comme prévu, la perplexité moyenne diminue lorsque l'on ajoute plus de données d'entraînement. En raison du domaine restreint de JW300 et de la Bible, un style littéraire proche du domaine Books, la diminution de la perplexité est faible lorsqu'on ajoute des données bibliques supplémentaires à JW300, à savoir −8 % (en) et −11 % (yo). Fait intéressant, JW300 et la Bible semblent également être proches du domaine TED (1ère et 2ème perplexités les plus faibles pour en et yo respectivement), ce qui peut être dû au contenu de discours/monologue dans les deux corpus d'entraînement. L'ajout du corpus MENYO-20k, diversifié en domaines, diminue largement la perplexité dans tous les domaines, avec une baisse majeure de −66 % sur IT (yo) et une baisse minimale de −1 % sur Books (en). Les scores de perplexité sont corrélés négativement avec les scores BLEU résultants dans le Tableau 3, avec un r de Pearson (r) de −0,367 (en) et −0,461 (yo), soulignant que les différences compositionnelles de domaine entre les sous-ensembles d'entraînement et de test constituent le principal facteur de variation de la qualité de traduction.

De plus, pour évaluer les différences de domaine lexical, nous calculons la couverture du vocabulaire (tokenisé, non encodé par paires d'octets) des différents domaines de l'ensemble de test par chacun des sous-ensembles d'entraînement (Figure 1, en bas). La couverture de vocabulaire augmente considérablement lorsque MENYO-20k est ajouté. Cependant, bien que la couverture du vocabulaire et les perplexités moyennes aient une forte corrélation (négative), r = -0,756 (en) et r = -0,689 (yo), une perplexité élevée ne signifie pas nécessairement une faible couverture du vocabulaire. Par exemple, la couverture du vocabulaire du domaine IT par JW300 est élevée (91% pour en) malgré des perplexités élevées (765 pour en). En général, la couverture du vocabulaire des ensembles de test est moins indicative de la performance de traduction résultante que la perplexité, montrant seulement une faible corrélation entre la couverture du vocabulaire et BLEU, avec r = 0,150 et r = 0,281 pour en et yo respectivement.

## 4 Traduction automatique neuronale pour Yorùbá-anglais

## 4.1 Systèmes

Traduction supervisée NMT Nous utilisons l'architecture transformer-base proposée par Vaswani et al. (2017) telle qu'implémentée dans Fairseq (Ott et al., 2019). Nous fixons le drop-out à 0,3 et la taille de lot à 10 240 tokens. Pour l'optimisation, nous utilisons adam (Kingma et Ba, 2015) avec β<sub>1</sub> = 0,9 et β<sub>2</sub> = 0,98 et un taux d'apprentissage de 0,0005. Le taux d'apprentissage a une mise à jour de préchauffage de 4000, en utilisant une fonction de perte d'entropie croisée lissée par les étiquettes avec une valeur de lissage des étiquettes de 0,1.

Semi-supervision via traduction inverse itérative Nous utilisons le système supervisé le mieux performant pour traduire les corpus monolingues décrits dans la section 3, ce qui donne 476k traductions inverses. Ces données sont utilisées avec le corpus original pour entraîner un nouveau système. Le processus se répète jusqu'à la convergence.

Affinage de mT5 Nous examinons une approche d'apprentissage par transfert en affinant un modèle massivement multilingue mT5 (Xue et al., 2021). mT5 avait été pré-entraîné sur 6,3 billions (6,3T) de tokens provenant de Common Crawl dans 101 langues (dont le yorùbá). Cette approche a déjà montré des résultats compétitifs sur d'autres langues (Tang et al., 2020). Dans nos expériences, nous utilisons mT5-base, un modèle doté de 580 millions de paramètres. Nous avons transféré tous les paramètres du modèle, y compris le vocabulaire des sous-mots.

Modèles NMT Publics Nous évaluons en outre les performances de trois systèmes NMT multilingues : OPUS-MT (Tiedemann et Thottingal, 2020), Google Multilingual NMT (GMNMT) (Arivazhagan et al., 2019) et M2M-100 de Facebook (Fan et al., 2020) avec 1,2 milliard de paramètres. Les trois modèles pré-entraînés sont tous entraînés sur plus de 100 langues. Alors que GMNMT et M2M-100 sont un seul modèle multilingue, les modèles OPUS-MT sont pour chaque direction de traduction, par exemple yo–en. Nous générons les traductions de l'ensemble de tests en utilisant l'interface Google Translate, et OPUS-MT en utilisant Easy-NMT. Pour M2M-100, nous utilisons Fairseq pour traduire l'ensemble de test.

## 4.2 Paramètres expérimentaux

Données et prétraitement Pour les expériences de MT, nous utilisons la partie d'entraînement de notre corpus MENYO-20k et deux autres corpus parallèles, Bible et JW300 (section 3). Pour ajuster les hyperparamètres, nous utilisons le split de développement des données multi-domaines qui a 3 397 paires de phrases et pour tester le split de test avec 6 633 phrases parallèles. Pour s'assurer que tous les corpus parallèles sont dans le même format, nous convertissons les textes Yorùbá dans le jeu de données JW300 en Unicode Normalization Form Composition (NFC), le format des textes Yorùbá dans la Bible et dans le corpus multi-domaines. Notre pipeline de prétraitement comprend la normalisation de la ponctuation, la tokenisation et la normalisation de la casse. Pour la normalisation de la ponctuation et la mise en majuscules, nous utilisons la boîte à outils Moses (Koehn et al., 2007) tandis que pour la tokenisation, nous utilisons Polyglot, puisque c'est le tokenizer utilisé dans JW300. Nous appliquons un BPE conjoint, avec un seuil de vocabulaire de 20 et 40k opérations de fusion.

Pour évaluer les modèles, nous utilisons le score BLEU tokenisé (Papineni et al., 2002) implémenté dans multi-bleu.perl et des intervalles de confiance (p = 95%) dans le package de notation. Puisque les diacritiques sont appliqués sur des caractères individuels, nous utilisons également chrF, un score F1 de n-gramme de caractères (Popović, 2015), pour les traductions en-yo.

Afin de diacritiser automatiquement les sorties MNMT et M2M-100 de Google à des fins de comparaison, nous entraînons un système de diacritisation automatique en utilisant la configuration supervisée de la NMT. Nous utilisons le côté Yorùbá de MENYO-20k et JW300, qui utilisent une diacritisation cohérente. Nous divisons le corpus résultant en portions d'entraînement (458k phrases), de test (517 phrases) et de développement (500 phrases). Nous appliquons un petit BPE de 2k opérations de fusion aux données. Nous appliquons du bruit sur les diacritiques en i) supprimant aléatoirement un diacritique avec une probabilité p = 0,3 et ii) en remplaçant aléatoirement un diacritique avec p = 0,3. La version corrompue du corpus est utilisée comme source de données, et le modèle NMT est entraîné pour reconstruire les signes diacritiques originaux. Sur l'ensemble de test, où la source corrompue a une BLEU (précision) de 19,0 (29,8), la reconstruction des signes diacritiques à l'aide de notre système conduit à une BLEU (précision) de 87,0 (97,1), soit une augmentation majeure de +68,0 (+67,3) respectivement.

## 4.3 Évaluation automatique

Comparaison interne Nous entraînons quatre moteurs NMT de base sur différents sous-ensembles des données d'entraînement: Bible (C1), JW300 (C2), JW300+Bible (C3) et JW300+Bible+MENYO-20k (C4). De plus, nous analysons l'effet de l'ajustement fin pour la traduction dans le domaine. Pour cela, nous ajustons le modèle convergé entraîné sur JW300+Bible sur MENYO-20k (C3+Transfer) et, de même, nous ajustons le modèle convergé entraîné sur JW300+Bible+MENYO-20k sur MENYO-20k (C4+Transfer). Cela donne six modèles NMT au total pour en-yo et yo-en chacun. Leur performance de traduction est évaluée sur l'ensemble de test MENYO-20k complet (Tableau 2, en haut) et plus tard, nous analysons la traduction dans le domaine dans le Tableau 3.

p07-01.png

Tableau 2 : Scores BLEU tokenisés avec intervalles de confiance (p = 95 %) et scores chrF sur le test complet pour les modèles NMT entraînés sur différents sous-ensembles des données d'entraînement C<sub>i</sub> (haut) et performances des systèmes externes (bas). Pour le yorùbá, nous analysons l'effet de la diacritisation : en–yop applique un diacritiseur interne sur les traductions obtenues à partir de modèles pré-entraînés et yo–enu rapporte les résultats en utilisant des textes yorùbá non diacritisés comme phrases sources pour l'entraînement (voir le texte). Les meilleurs scores par bloc sont soulignés et en gras globalement.

Comme prévu, les scores BLEU obtenus après l'entraînement sur Bible seulement (C1) sont faibles, avec BLEU 2,2 et 1,4 pour en-yo et yo-en respectivement, ce qui est dû à sa petite quantité de données d'entraînement. L'entraînement sur le corpus JW300 plus volumineux (C2) conduit à des scores plus élevés de BLEU 7,5 (en–yo) et 9,6 (yo–en), tandis que sa combinaison avec la Bible (C3) n'entraîne qu'une faible augmentation de BLEU +0,6 et +1,2 pour en-yo et yo-en respectivement. Lorsqu'on ajoute en plus MENYO‑20k (C4) aux données d'entraînement, la qualité de traduction augmente de +2,8 (en–yo) et +3,2 (yo–en). Lorsqu'au lieu d'ajouter MENYO-20k au pool d'entraînement, il est utilisé pour le réglage fin du modèle convergé JW300+Bible, (C3+Transfer) l'augmentation du BLEU par rapport à JW300+Bible est encore plus grande pour en-yo (BLEU +4,2), ce qui donne le meilleur modèle global, avec un BLEU de 12,3. Pour yo-en, l'ajustement fin est légèrement moins efficace (BLEU 13,2) que le simple ajout de MENYO-20k aux données d'entraînement (BLEU 14,0). Comme on peut le voir dans la sous-section 3.3, les perplexités et la couverture du vocabulaire en anglais ne sont pas aussi éloignées parmi les ensembles d'entraînement/test que dans le Yorùbá, donc l'étape d'affinement s'est avérée moins efficace.

Lorsque nous utilisons le jeu de données MENYO-20k pour le réglage fin du modèle convergé JW300+Bible+MENYO-20k (C4+Transfer), nous observons une augmentation du score BLEU par rapport à JW300+Bible pour les deux directions de traduction : +4,3 pour en-yo et +3,8 pour yo–en. C’est le système le plus performant et celui que nous utilisons pour la rétro-traduction. Le tableau 2 montre également les performances du système semi-supervisé (C4+Transfer+BT). Après deux itérations de BT, nous obtenons une amélioration de +3,6 points BLEU en yo–en. Il n'y a cependant aucune amélioration dans la direction en-yo probablement parce qu'une partie importante de nos données monolingues est basée sur JW300. Enfin, l'ajustement fin de mT5 avec MENYO-20k n'améliore pas les résultats par rapport à l'ajustement fin du seul système JW300+Bible sur en–yo, mais il les améliore pour yo–en. Encore une fois, les systèmes multilingues sont plus robustes lorsqu'ils sont utilisés pour l'anglais, et nous avons besoin de la contribution de la rétro-traduction pour surpasser le mT5 générique.

Comparaison externe Nous évaluons les performances des moteurs multilingues open source présentés dans la section précédente sur l'ensemble de tests complet (tableau 2, en bas). OPUS-MT, bien qu'aucun modèle ne soit disponible pour en–yo, atteint un BLEU de 5,9 pour yo–en. Ainsi, malgré son entraînement sur JW300 et d'autres corpus yo-en disponibles sur OPUS, il est largement dépassé par notre modèle NMT entraîné uniquement sur JW300 (BLEU +3,7). Cela peut être causé par certains des corpus bruités inclus dans OPUS (comme CCaligned), qui peuvent déprécier la qualité de traduction.

Le M2M-100 de Facebook est largement dépassé, même par notre simple baseline JW300, de 5 points BLEU dans les deux sens de traduction. Un examen manuel des extractions LASER en-yo utilisées pour entraîner M2M-100 montre que celles-ci sont très bruitées, comme l'ont constaté Caswell et al. (2021), ce qui explique les mauvaises performances de traduction.

Google, en revanche, obtient des résultats impressionnants avec GMNMT pour la direction yo-en, avec un BLEU de 22,4. La direction inverse en–yo, en revanche, affiche une performance nettement inférieure (BLEU 3,7), surpassée même par notre simple référence JW300 (BLEU +3,8). La différence de performance pour l'anglais peut être attribuée à la nature hautement multilingue mais centrée sur l'anglais du modèle MNMT de Google. Comme l'ont déjà remarqué Arivazhagan et al. (2019), les paires de langues peu dotées bénéficient de la multilingualité lorsqu'elles sont traduites en anglais, mais les améliorations sont mineures lorsqu'elles sont traduites dans la langue non anglaise. Pour l'autre direction de traduction, en–yo, nous remarquons que de nombreux signes diacritiques sont perdus dans les traductions de Google, ce qui nuit aux scores BLEU. Le fait que cette baisse des scores BLEU affecte réellement la compréhension ou non est analysé via une évaluation humaine (Section 4.4).

La diacritisation Les diacritiques sont importantes pour les embeddings Yorùbá (Alabi et al., 2020). Cependant, ils sont souvent ignorés dans les modèles multilingues populaires (par exemple, BERT multilingue (Devlin et al., 2019)) et ne sont pas toujours disponibles dans les corpus d’entraînement et même dans les ensembles de tests. Afin d'étudier si les diacritiques en TA yorùbá peuvent aider à désambiguïser les choix de traduction, nous entraînons en plus des modèles équivalents yo–enu sur JW300 non diacritisé, JW300+Bible et JW300+Bible+MENYO-20k (Tableau 2, indiqués comme yo–enu par rapport à ceux avec diacritiques yo–en). Puisqu'il est impossible de générer un texte yorùbá correct lors d'un entraînement sans diacritique, les systèmes en–you ne sont pas entraînés. Alternativement, nous restaurons les diacritiques en utilisant notre diacritiseur interne dans la sortie des modèles open source qui produisent du texte non diacritisé.

Les résultats pour yo-en ne sont pas concluants. La diacritisation est utile lorsque seules des données hors domaine sont utilisées dans l'apprentissage (JW300, JW300+Bible pour les tests sur MENYO-20k). Dans ce cas, le domaine des données d'entraînement est très différent de celui de l'ensemble de test, et une désambiguïsation est nécessaire pour ne pas biaiser tout le lexique vers le domaine religieux. Lorsque nous incluons des données dans le domaine (JW300+Bible+MENYO-20k), les deux modèles fonctionnent également bien, avec BLEU 14.0 pour les versions diacritées et non diacritées. La diacritisation n'est pas nécessaire lorsque nous ajustons le modèle avec des données qui partagent le domaine avec l'ensemble de test (JW300+Bible+Transfer), BLEU est de 13,2 pour la version diacritée contre BLEU 13,9 pour la version non diacritée.

Dans la pratique, cela signifie que, lorsque les données d'entraînement sont loin du domaine souhaité, investir du travail pour une entrée source Yorùbá diacritée propre peut aider à améliorer les performances de traduction. Lorsque plus de données sont présentes, la diacritisation devient moins importante, puisque le contexte suffit pour la désambiguïsation.

Lorsque le Yorùbá est la langue cible, la diacritisation est toujours nécessaire. Un exemple en est les faibles scores automatiques que GMNMT (BLEU 3,7, chrF 18,5) et M2M-100 (BLEU 3,3, chrF 15,8) obtiennent pour la traduction en-yo. Le bas du Tableau 2 (indiqué comme en–yop) montre les améliorations après restauration automatique du diacritique, à savoir BLEU + 6,9 points, chrF +15,9 pour GMNMT ; et +3,5 et +9,9 pour M2M-100. Même si le diacritiseur n'est pas parfait, les diacritiques ne semblent pas suffire pour obtenir des résultats à l'état de l'art selon les métriques automatiques : l'ajustement fin avec des données de haute qualité (C4+Transfer+BT, chrF 34,6) reste meilleur que l'utilisation de systèmes volumineux mais inadaptés.

p09-01.png

Tableau 3 : BLEU tokenisé sur différents domaines de l'ensemble de test pour les modèles de TMN entraînés sur différents sous-ensembles des données d'entraînement, avec les résultats les mieux notés par domaine en gras.

p09-02.png

Tableau 4 : Évaluation humaine pour les modèles de TA en-yo et yo-en (C4+Transfer (C4+Trf), C4+Trf+BT, mT5+Trf et GMNMT) en termes d'adéquation, de fluidité et d'exactitude de la prédiction de la diacritique. La note significativement différente de GMNMT est indiquée par * (test T p < 0,05).

Afin d'analyser les performances spécifiques au domaine des différents modèles de NMT, nous évaluons chaque modèle sur les différents sous-ensembles de domaine de l'ensemble de test (tableau 3). Le sous-ensemble Proverbe est particulièrement difficile dans les deux directions, car il affiche la performance de traduction la plus faible parmi tous les domaines, c'est-à-dire un BLEU maximal de 9,04 (en–yo) et 8,74 (yo–en). Cela est dû au fait que les proverbes n'ont souvent pas d'équivalents littéraux dans la langue cible, les rendant ainsi particulièrement difficiles à traduire. Le domaine TED est le domaine de test le plus performant, avec un BLEU maximum de 16,1 (en–yo) et 16,8 (yo–en). Cela peut être attribué à la couverture de base décente du domaine TED par JW300 et Bible ensemble (monologues) avec les données de domaine TED supplémentaires incluses dans la répartition d'entraînement MENYO-20k (507 paires de phrases). De plus, la plupart des résultats du BLEU concordent avec les résultats de la perplexité LM et les conclusions tirées à la sous-section 3.3. En raison de la proximité de Bible et JW300 avec le domaine du livre, nous n'observons que de faibles améliorations du BLEU sur ce domaine, à savoir +0,2 (en–yo) et +0,7 (yo–en), lors de l'ajout de MENYO-20k (C4) au pool de données d'entraînement JW300+Bible (C3). D'autre part, le domaine informatique bénéficie le plus des données supplémentaires de MENYO-20k, avec des gains majeurs de BLEU de +5,5 (en–yo) et 4,6 (yo–en), grâce à l'introduction de contenu du domaine informatique dans les données d'entraînement de MENYO-20k (∼ 1k paires de phrases), totalement absent de JW300 et de la Bible.

## 4.4 Évaluation humaine

Pour mieux comprendre la qualité des modèles de traduction et l'intelligibilité des traductions, nous comparons trois modèles les plus performants en en–yo et yo–en.

Pour en–yo, nous utilisons C4+Transfer, C4+Transfer+BT et GMNMT.

Bien que GMNMT ne soit pas le troisième meilleur système selon BLEU (Tableau 2), nous nous intéressons à l’étude des signes diacritiques dans la qualité et l’intelligibilité de la traduction. Pour la paire yo–en, nous choisissons C4+Transfer+BT, mT5+Transfer et GMNMT, qui sont les 3 modèles avec les scores BLEU les plus élevés du Tableau 2.

Nous demandons à 7 locuteurs natifs du yorùbá maîtrisant l'anglais d'évaluer l'adéquation, la fluidité et l'exactitude des signes diacritiques dans un sous-ensemble de phrases de test. Quatre d'entre eux ont évalué la direction de traduction en–yo et les autres ont évalué la direction opposée yo–en. Nous sélectionnons au hasard 100 phrases dans les sorties des six systèmes et en dupliquons 5 pour vérifier la cohérence intra-accord de nos évaluateurs. Chaque annotateur doit ensuite évaluer 105 phrases par système sur une échelle de Likert de 1 à 5 pour chacune des caractéristiques (pour l'anglais, l'exactitude des signes diacritiques ne peut pas être évaluée). Nous calculons l'accord entre les évaluateurs en utilisant le  de Krippendorff. L'accord inter-évaluateurs par tâche est de 0,44 (adéquation), 0,40 (fluidité) et 0,87 (diacritiques) pour le Yorùbá, et 0,71 (adéquation), 0,55 (fluidité) pour la langue anglaise. Nous observons que de nombreux évaluateurs attribuent souvent le score de fluidité pour de nombreuses phrases avec les mêmes valeurs (par exemple 4 ou 5), ce qui se traduit par un α de Krippendorff inférieur pour la fluidité. L'accord interne pour les quatre évaluateurs Yorùbá est de 0,75, 0,91, 0,66 et 0,87, tandis que l'accord interne pour les trois évaluateurs anglais dans toutes les tâches d'évaluation est de 0,92, 0,71 et 0,81.

Pour yo–en, nos évaluateurs ont jugé en moyenne que GMNMT était le meilleur en termes d'adéquation (4,02 sur 5) et de fluidité (4,71), suivi de mT5+Transfer, ce qui montre que l'ajustement fin de modèles massivement multilingues profite également à la TA des langues peu dotées, surtout en termes de fluidité (4,39). Ceci contredit les résultats de l'évaluation automatique qui préfère C4+Transfer+BT à mT5+Transfer.

Pour en–yo, GMNMT reste le meilleur en termes d'adéquation (3,69) suivi de C4+Transfer+BT, mais obtient les moins bons résultats en termes de fluidité et d'exactitude de prédiction de la diacritique. Ainsi, la mauvaise qualité des diacritiques affecte la fluidité et pénalise drastiquement les métriques automatiques telles que BLEU, mais n'interfère pas avec l'intelligibilité des traductions comme le montre la bonne note moyenne d'adéquation. La restauration automatique des diacritiques pour le Yorùbá (Orife, 2018; Orife et al., 2020) peut donc être très utile pour améliorer la qualité de la traduction. C4+Transfer et C4+Transfer+BT obtiennent des performances similaires avec des scores élevés en fluidité et un score quasi parfait en exactitude de prédiction des diacritiques (4,91 ± 0,1), car ils ont été entraînés sur des corpus nettoyés.

## 5 Travaux connexes

Afin de rendre la MT disponible pour un plus large éventail de communautés linguistiques, les dernières années ont vu un effort dans la création de nouveaux corpus parallèles pour les paires de langues à faibles ressources. Récemment, Guzmán et al. (2019) ont fourni de nouveaux bancs d'essai supervisés, semi-supervisés et non supervisés pour les langues indo-aryennes {singhalais, népalais}–anglais sur un ensemble d'évaluation de phrases traduites professionnellement provenant des Wikipédia en singhalais, népalais et anglais.

De nouveaux corpus parallèles axés sur les langues africaines couvrent les langues sud-africaines ({afrikaans, isiZulu, sotho du Nord, setswana, xitsonga}–anglais) (Groenewald et Fourie, 2009) avec des bancs d'essai de TA évalués dans Martinus et Abbott (2019), ainsi que l'amharique–anglais multidomaine (actualités, Wikipédia, Twitter, conversationnel) (Hadgu et al., 2020) et l'igbo–anglais multidomaine (gouvernement, Wikipédia, actualités, etc.) (Ezeani et al., 2020). En outre, le projet LORELEI (Strassel et Tracey, 2016) a créé des corpus parallèles pour une variété de paires de langues à faibles ressources, y compris un certain nombre de langues nigero-congolaises telles que {isiZulu, Twi, Wolof, Yorùbá }-anglais. Cependant, ceux-ci ne sont pas en libre accès. Au contraire, Masakhane (∀ et al., 2020) est un projet participatif en cours axé sur la création de nouveaux corpus parallèles librement accessibles et de modèles de référence de TA pour une grande variété de langues africaines.

Bien que la création de ressources parallèles pour les paires de langues à faibles ressources soit une approche pour augmenter le nombre de communautés linguistiques couvertes par la MT, cela ne correspond pas au nombre de combinaisons linguistiques possibles. Une autre ligne de recherche se concentre sur la TA à faibles ressources du côté de la modélisation, en développant des méthodes qui permettent à un système de TA d'apprendre la tâche de traduction avec de plus petites quantités de signaux de supervision. Cela se fait en exploitant les signaux de supervision plus faibles dans des quantités plus importantes de données monolingues disponibles, par exemple en identifiant des données parallèles supplémentaires dans des corpus monolingues (Artetxe et Schwenk, 2019; Schwenk et al., 2021, 2020), des corpus comparables (Ruiter et al., 2019, 2021), ou en incluant des tâches d'auto-encodage (Currey et al., 2017) ou de modélisation de langage (Gulcehre et al., 2015; Ramachandran et al., 2017) pendant l'entraînement. Les paires de langues peu dotées peuvent tirer parti des langues bien dotées grâce à l'apprentissage par transfert (Zoph et al., 2016), par exemple dans un cadre zero-shot (Johnson et al., 2017), en utilisant des modèles de langage pré-entraînés (Lample and Conneau, 2019), ou en trouvant un chemin optimal de pivotement à travers des langues apparentées (Leng et al., 2019). En adaptant les hyperparamètres du modèle au scénario à faibles ressources, Sennrich et Zhang (2019) ont pu réaliser des améliorations impressionnantes par rapport à un système NMT standard.

## 6 Conclusion

Nous présentons MENYO-20k, un nouveau corpus parallèle multi-domaine en-yo pour la traduction automatique et l'adaptation de domaine. En définissant une partition entraînement-développement-test standardisée de ce corpus, nous fournissons plusieurs bancs d'essai NMT pour de futures recherches sur la tâche de TA en-yo. De plus, nous analysons les différences de domaine sur le corpus MENYO-20k et la performance de traduction des modèles NMT entraînés sur des corpus religieux, tels que JW300 et Bible, à travers les différents domaines. Nous montrons que, bien qu'il ne contienne que 10k phrases parallèles, l'ajout de la partition d'entraînement du corpus MENYO-20k à JW300 et Bible améliore largement les performances de traduction sur tous les domaines. De plus, nous entraînons une variété de bancs d'essai de TA supervisés, semi-supervisés et affinés sur les corpus en–yo disponibles, créant une référence de haute qualité qui surpasse les modèles massivement multilingues actuels, par exemple Google MNMT de +18,8 BLEU (en–yo). Cela montre l'impact positif de l'utilisation de plus petites quantités de données de haute qualité (par exemple, C4+Transfer, BLEU 12,4) qui prennent en compte les caractéristiques spécifiques à la langue, c'est-à-dire les signes diacritiques, par rapport à des quantités massives de données bruitées (Facebook M2M-100, BLEU 3,3). En plus d'avoir des scores BLEU faibles, notre évaluation humaine révèle que les modèles entraînés sur des diacritiques de faible qualité (Google MNMT) souffrent particulièrement en fluidité, tout en restant intelligibles pour le lecteur. Bien que des données correctement diacritisées soient essentielles pour la traduction en–yo, elles n'ont un impact sur la qualité de traduction yo–en que lorsqu'il existe un décalage de domaine entre les données d'entraînement et de test.

## Remerciements

Nous tenons à remercier Adebayo O. Adeojo, Babunde O. Popoola, Olumide Awokoya, Modupe Olaniyi, Princess Folasade, Akinade Idris, Tolulope Adelani, Oluyemisi Olaose, et Benjamin Ajibade pour leur soutien dans la traduction des phrases anglaises en yorùbá, la vérification des diacritiques du yorùbá, et l'évaluation humaine. Nous remercions Bayo Adebowale et 'Dele 'Adelani pour le don de leurs livres (« Out of His Mind » et « Ojowu »). Nous remercions Iroro Orife pour avoir fourni le corpus de la Bible et le corpus des Proverbes Yorùbá. Nous remercions Marine Carpuat, Mathias Müller, et l'ensemble de la communauté Masakhane NLP pour leurs retours. Nous sommes également reconnaissants envers Damyana Gateva pour les évaluations avec des modèles open-source. Ce projet a été financé par la bourse AI4D language dataset (Siminyu et al., 2021). DIA reconnaît le soutien du projet COMPRISE financé par l'UE H2020 dans le cadre de l'accord de subvention n ° 3081705. La CEB est partiellement financée par le ministère fédéral allemand de l'Éducation et de la Recherche sous le code de financement 01IW20010. Les auteurs sont responsables du contenu de cette publication.

## Notes

∗ * Contribution égale au travail

1 http://opus.nlpl.eu

2 https://github.com/uds-lsv/menyo-20k_MT

3 https://www.bbc.com/yoruba

4 https://github.com/aboSamoor/polyglot

5 https://punchng.com

6 https://von.gov.ng

7 Nous n'utilisons pas de données codées par paires d'octets ici, car, en raison de la nature du BPE, le chevauchement de vocabulaire serait proche de 1 entre tous les ensembles d'entraînement et de test.

8 https://github.com/pytorch/fairseq

9 https://translate.google.com/

10 https://github.com/UKPLab/EasyNMT

11 https://github.com/lvapeab/confidence_intervals

12 Nous ne considérons pas la Bible seule. En raison de sa petite taille de données, les scores BLEU sont moins indicatifs.

13 https://www.k4all.org/project/language-dataset-fellowship/

14 https://globalvoices.org

15 Également disponible sur https://github.com/Niger-Volta-LTI/yoruba-text

16 https://learningequality.org/kolibri

## Références

Agić, Ž. and Vulić, I. (2019). JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Al-Rfou, R. (2015). Polyglot: A massive multilingual natural language processing pipeline. PhD thesis, Stony Brook University.

Alabi, J., Amponsah-Kaakyire, K., Adelani, D., and España-Bonet, C. (2020). Massive vs. curated embeddings for low-resourced languages: the case of Yorùbá and Twi. In Proceedings of the 12th Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Arivazhagan, N., Bapna, A., Firat, O., Lepikhin, D., Johnson, M., Krikun, M., Chen, M. X., Cao, Y., Foster, G. F., Cherry, C., Macherey, W., Chen, Z., and Wu, Y. (2019). Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv e-prints 1907.05019.

Artetxe, M. and Schwenk, H. (2019). Margin-based parallel corpus mining with multilingual sentence embeddings. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 3197–3203, Florence, Italy. Association for Computational Linguistics.

Barrault, L., Bojar, O., Bougares, F., Chatterjee, R., Costa-jussà, M. R., Federmann, C., Fishel, M., Fraser, A., Graham, Y., Guzman, P., Haddow, B., Huck, M., Yepes, A. J., Koehn, P., Martins, A., Morishita, M., Monz, C., Nagata, M., Nakazawa, T., and Negri, M., editors (2020). Proceedings of the Fifth Conference on Machine Translation. Association for Computational Linguistics, Online.

Beyer, A., Kauermann, G., and Schütze, H. (2020). Embedding space correlation as a measure of domain similarity. In Proceedings of the 12th Language Resources and Evaluation Conference, pages 2431–2439, Marseille, France. European Language Resources Association.

Caswell, I., Kreutzer, J., Wang, L., Wahab, A., van Esch, D., Ulzii-Orshikh, N., Tapo, A., Subramani, N., Sokolov, A., Sikasote, C., Setyawan, M., Sarin, S., Samb, S., Sagot, B., Rivera, C., Rios, A., Papadimitriou, I., Osei, S., Ortiz Suárez, P. J., Orife, I., Ogueji, K., Niyongabo, R. A., Nguyen, T. Q., Müller, M., Müller, A., Hassan Muhammad, S., Muhammad, N., Mnyakeni, A., Mirzakhalov, J., Matangira, T., Leong, C., Lawson, N., Kudugunta, S., Jernite, Y., Jenny, M., Firat, O., Dossou, B. F. P., Dlamini, S., de Silva, N., Çabuk Ballı, S., Biderman, S., Battisti, A., Baruwa, A., Bapna, A., Baljekar, P., Abebe Azime, I., Awokoya, A., Ataman, D., Ahia, O., Ahia, O., Agrawal, S., and Adeyemi, M. (2021). Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets. arXiv e-prints, page arXiv:2103.12028.

Currey, A., Miceli Barone, A. V., and Heafield, K. (2017). Copied monolingual data improves low-resource neural machine translation. In Proceedings of the Second Conference on Machine Translation, pages 148–156, Copenhagen, Denmark. Association for Computational Linguistics.

Devlin, J., Chang, M.-W., Lee, K., and Toutanova, K. (2019). BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Eberhard, D. M., Simons, G. F., and (eds.), C. D. F. (2019). Ethnologue: Languages of the world. twenty-second edition.

España-Bonet, C., Barrón-Cedeño, A., and Màrquez, L. (2020). Tailoring and Evaluating the Wikipedia for in-Domain Comparable Corpora Extraction. arXiv e-prints 2005.01177, pages 1–26.

Ezeani, I., Rayson, P., Onyenwe, I., Chinedu, U., and Hepple, M. (2020). Igbo-english machine translation: An evaluation benchmark. In Eighth International Conference on Learning Representations: ICLR 2020.

Fan, A., Bhosale, S., Schwenk, H., Ma, Z., El-Kishky, A., Goyal, S., Baines, M., Celebi, O., Wenzek, G., Chaudhary, V., Goyal, N., Birch, T., Liptchinsky, V., Edunov, S., Grave, E., Auli, M., and Joulin, A. (2020). Beyond english–centric multilingual machine translation. arXiv e-prints 2010.11125.

∀, Nekoto, W., Marivate, V., Matsila, T., Fasubaa, T., Fagbohungbe, T., Akinola, S. O., Muhammad, S., Kabongo Kabenamualu, S., Osei, S., Sackey, F., Niyongabo, R. A., ..., Ogueji, K., Siminyu, K., Kreutzer, J., .., and Bashir, A. (2020). Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Groenewald, H. J. and Fourie, W. (2009). Introducing the autshumato integrated translation environment. In Proceedings of the 13th Annual conference of the European Association for Machine Translation, pages 190–196, Barcelona, Spain. European Association for Machine Translation.

Gulcehre, C., Firat, O., Xu, K., Cho, K., Barrault, L., Lin, H.-C., Bougares, F., Schwenk, H., and Bengio, Y. (2015). On using monolingual corpora in neural machine translation. arXiv preprint arXiv:1503.03535.

Guzmán, F., Chen, P.-J., Ott, M., Pino, J., Lample, G., Koehn, P., Chaudhary, V., and Ranzato, M. (2019). The FLORES evaluation datasets for low-resource machine translation: Nepali–English and Sinhala–English. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 6098–6111, Hong Kong, China. Association for Computational Linguistics.

Hadgu, A. T., Beaudoin, A., and Aregawi, A. (2020). Evaluating Amharic Machine Translation. arXiv e-prints 2003.14386.

Heafield, K. (2011). KenLM: Faster and smaller language model queries. In Proceedings of the Sixth Workshop on Statistical Machine Translation, pages 187–197, Edinburgh, Scotland. Association for Computational Linguistics.

Johnson, M., Schuster, M., Le, Q. V., Krikun, M., Wu, Y., Chen, Z., Thorat, N., Viégas, F. B., Wattenberg, M., Corrado, G., Hughes, M., and Dean, J. (2017). Google's Multilingual Neural Machine Translation System: Enabling Zero-Shot Translation. Transactions of the Association for Computational Linguist, 5:339–351.

Kingma, D. P. and Ba, J. (2015). Adam: A method for stochastic optimization. In International Conference for Learning Representations (ICLR).

Koehn, P., Hoang, H., Birch, A., Callison-Burch, C., Federico, M., Bertoldi, N., Cowan, B., Shen, W., Moran, C., Zens, R., Dyer, C., Bojar, O., Constantin, A., and Herbst, E. (2007). Moses: Open source toolkit for statistical machine translation. In Proceedings of the 45th Annual Meeting of the Association for Computational Linguistics Companion Volume Proceedings of the Demo and Poster Sessions, pages 177–180, Prague, Czech Republic. Association for Computational Linguistics.

Lample, G. and Conneau, A. (2019). Cross-lingual language model pretraining. In Wallach, H., Larochelle, H., Beygelzimer, A., d'Alché-Buc, F., Fox, E., and Garnett, R., editors, Advances in Neural Information Processing Systems, volume 32, pages 7059–7069. Curran Associates, Inc.

Leng, Y., Tan, X., Qin, T., Li, X.-Y., and Liu, T.-Y. (2019). Unsupervised pivot translation for distant languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 175–183.

Martinus, L. and Abbott, J. Z. (2019). A focus on neural machine translation for african languages. arXiv e-prints 1906.05685.

Orife, I., Adelani, D., Fasubaa, T. E., Williamson, V., Oyewusi, W. F., Wahab, O., and Túbosún, K. (2020). Improving Yorùbá Diacritic Restoration. ArXiv, abs/2003.10564.

Orife, I. F. d. (2018). Sequence-to-Sequence Learning for Automatic Yorùbá Diacritic Restoration. In Proceedings of the Interspeech, pages 27–35.

Ott, M., Edunov, S., Baevski, A., Fan, A., Gross, S., Ng, N., Grangier, D., and Auli, M. (2019). Fairseq: A fast, extensible toolkit for sequence modeling. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics (Demonstrations), pages 48–53, Minneapolis, Minnesota. Association for Computational Linguistics.

Papineni, K., Roukos, S., Ward, T., and Zhu, W.-J. (2002). Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Popović, M. (2015). chrF: character n-gram f-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Ramachandran, P., Liu, P., and Le, Q. (2017). Unsupervised pretraining for sequence to sequence learning. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 383–391, Copenhagen, Denmark. Association for Computational Linguistics.

Resnik, P., Olsen, M. B., and Diab, M. T. (1999). The Bible as a Parallel Corpus: Annotating the 'Book of 2000 Tongues'. Computers and the Humanities, 33:129–153.

Ruiter, D., España-Bonet, C., and van Genabith, J. (2019). Self-supervised neural machine translation. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1828–1834, Florence, Italy. Association for Computational Linguistics.

Ruiter, D., Klakow, D., van Genabith, J., and España-Bonet, C. (2021). Integrating Unsupervised Data Generation into Self-Supervised Neural Machine Translation for Low-Resource Languages. In Proceedings of Machine Translation Summit (Research Track). European Association for Machine Translation.

Schwenk, H., Chaudhary, V., Sun, S., Gong, H., and Guzmán, F. (2021). WikiMatrix: Mining 135M Parallel Sentences in 1620 Language Pairs from Wikipedia. In Merlo, P., Tiedemann, J., and Tsarfaty, R., editors, Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, EACL 2021, Online, April 19 - 23, 2021, pages 1351–1361. Association for Computational Linguistics.

Schwenk, H., Wenzek, G., Edunov, S., Grave, E., and Joulin, A. (2020). Ccmatrix: Mining billions of high-quality parallel sentences on the web. arXiv e-prints arXiv:1911.04944.

Sennrich, R., Haddow, B., and Birch, A. (2016). Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715–1725.

Sennrich, R. and Zhang, B. (2019). Revisiting low-resource neural machine translation: A case study. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 211–221, Florence, Italy. Association for Computational Linguistics.

Siminyu, K., Kalipe, G., Orlic, D., Abbott, J., Marivate, V., Freshia, S., Sibal, P., Neupane, B., Adelani, D., Taylor, A., Ali, J. T., Degila, K., Balogoun, M., Diop, T. I., David, D., Fourati, C., Haddad, H., and Naski, M. (2021). Ai4d - african language program. ArXiv, abs/2104.02516.

Strassel, S. and Tracey, J. (2016). LORELEI language packs: Data, tools, and resources for technology development in low resource languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC 2016), pages 3273–3280, Portorož, Slovenia. European Language Resources Association (ELRA).

Tang, Y., Tran, C., Li, X., Chen, P., Goyal, N., Chaudhary, V., Gu, J., and Fan, A. (2020). Multilingual translation with extensible multilingual pretraining and fine-tuning. ArXiv, abs/2008.00401.

Tiedemann, J. and Thottingal, S. (2020). OPUS-MT – building open translation services for the world. In Proceedings of the 22nd Annual Conference of the European Association for Machine Translation, pages 479–480, Lisboa, Portugal. European Association for Machine Translation.

Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, L. u., and Polosukhin, I. (2017). Attention is all you need. In Advances in Neural Information Processing Systems, pages 5998–6008.

Xue, L., Constant, N., Roberts, A., Kale, M., Al-Rfou, R., Siddhant, A., Barua, A., and Raffel, C. (2021). mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Zoph, B., Yuret, D., May, J., and Knight, K. (2016). Transfer learning for low-resource neural machine translation. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1568–1575, Austin, Texas. Association for Computational Linguistics.

p16-01.png

Tableau 5 : Sources de collecte des ensembles de données avec langue(s) source(s) et nombre de phrases contenues.

## A Annexe

## A.1 Collecte d'ensembles de données pour MENYO-20k

Le tableau 5 résume les textes recueillis, leur source, la langue originale des textes et le nombre de phrases de chaque source. Nous avons collecté à la fois des corpus parallèles librement disponibles sur le web et des corpus monolingues que nous souhaitons traduire (par exemple, les conférences TED) pour construire le corpus MENYO-20k. Quelques phrases ont été données par des traducteurs professionnels, comme les « courts textes » du tableau 5. Nous fournissons une description plus spécifique des sources de données ci-dessous.

Jehovah Witness News Nous avons collecté uniquement des articles parallèles « newsroom » (ou « Ìròyìn » en yorùbá) du site web JW.org afin de rassembler des textes qui ne relèvent pas du domaine religieux. Comme le montre le tableau 5, nous avons recueilli 3 508 phrases sur leur site Web, et nous avons confirmé manuellement que les phrases ne sont pas en JW300. Le contenu des nouvelles fait surtout état de persécutions de membres des témoins de Jéhovah dans le monde entier, et peut parfois contenir des versets bibliques pour encourager les croyants.

Voice of Nigerian News Nous avons extrait des textes parallèles du site web VON, un site d'actualités gouvernementales nigérian qui prend en charge sept langues avec un large public dans le pays (arabe, anglais, fulfuldé, français, haoussa, igbo et yorùbá). Malgré la grande disponibilité des textes, la qualité des textes yorùbá est très médiocre, on peut voir plusieurs problèmes d'orthographe et de diacritiques. Nous avons demandé à des traducteurs et à d’autres locuteurs natifs de vérifier et de corriger chaque phrase.

Global Voices News Nous avons obtenu des phrases parallèles à partir du site web Global Voices, contribuées par des journalistes, des écrivains et des bénévoles. Le site web prend en charge plus de 50 langues, avec des contenus majoritairement traduits de l'anglais, du français, du portugais ou de l'espagnol.

Transcriptions de conférences TED Nous avons sélectionné 28 transcriptions de conférences TED en anglais couvrant principalement des questions autour de l'Afrique comme la santé, l'égalité des sexes, la corruption, la faune et les médias sociaux, par exemple « How young Africans found a voice on Twitter » (voir le tableau 6 pour les titres de conférences TED sélectionnés). Les articles ont été traduits par un traducteur professionnel et vérifiés par un autre.

p17-01.png

Tableau 6: Titres des conférences TED.

Proverbes : le yorùbá possède de nombreux proverbes et des paroles de sagesse culturelles souvent citées par les personnes âgées. Nous avons obtenu 2 700 phrases de textes yo-en parallèles à partir de Twitter.

Avec l'autorisation de l'auteur (Bayo Adebowale) du livre "Out of His Mind", initialement publié en anglais, nous avons traduit l'ensemble du livre en Yorùbá et vérifié les diacritiques.

Textes de localisation de logiciels (numériques)
Nous avons obtenu des traductions de certaines documentations logicielles telles que Kolibri à partir de projets antérieurs de traducteurs professionnels. Ces textes incluent des termes très techniques.

Transcriptions de films Nous avons obtenu la traduction d'un film nigérian "Unsane" sur YouTube à partir d'un projet antérieur d'un traducteur professionnel. La langue du film est le Yorùbá et l'anglais, avec la transcription également fournie en anglais.

Autres textes courts D'autres textes courts comme la Déclaration universelle des droits de l'homme, la licence Creative Commons, des transcriptions radio et des textes ont été obtenus auprès de traducteurs professionnels et de sources en ligne. Le tableau 1 résume le nombre de phrases obtenues de chaque source.
