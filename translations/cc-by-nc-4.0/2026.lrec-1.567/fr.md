> Machine translation (fr) of "YoNER: A New Yorùbá Multi-domain Named Entity Recognition Dataset" by Peace Busola Falola, Jesujoba Alabi, Solomon O. Akinola, Folashade T. Ogunajo, Emmanuel Oluwadunsin Alabi, David Ifeoluwa Adelani, https://aclanthology.org/2026.lrec-1.567/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## YoNER: Un nouveau jeu de données de reconnaissance d'entités nommées multi-domaines en Yorùbá

Peace Busola Falola, Jesujoba Alabi, Solomon O. Akinola, Folashade T. Ogunajo, Emmanuel Oluwadunsin Alabi, David Ifeoluwa Adelani

**Affiliations**  
Peace Busola Falola1, Jesujoba O. Alabi2, Solomon O. Akinola1, Folashade T. Ogunajo3,  
Emmanuel Oluwadunsin Alabi1, David Ifeoluwa Adelani5  
1University of Ibadan, Nigeria, 2Saarland University, Germany, 3Atiba University, Nigeria,  
5Mila - Quebec AI Institute, McGill University, and Canada CIFAR AI Chair  
, 

## Résumé

La reconnaissance d'entités nommées (NER) est une tâche fondamentale du traitement automatique des langues, mais la recherche en Yorùbá a été limitée par des ressources restreintes et spécifiques au domaine. Les ressources existantes, telles que MasakhaNER (un corpus annoté manuellement dans le domaine de l'actualité) et WikiAnn (créé automatiquement à partir de Wikipedia), sont précieuses mais limitées en termes de couverture de domaine. Pour combler cette lacune, nous présentons YoNER, un nouveau jeu de données NER multidomaine en Yorùbá qui étend la couverture des entités au-delà des actualités et de Wikipédia. L'ensemble de données comprend environ 5 000 phrases et 100 000 jetons collectés dans cinq domaines, dont la Bible, les blogs, les films, la radio et Wikipédia, et annotés avec trois types d'entités: personne (PER), organisation (ORG) et emplacement (LOC), selon les directives de style CoNLL. L'annotation a été réalisée manuellement par trois locuteurs natifs du Yorùbá, avec une concordance inter-juges de plus de 0,70, garantissant une qualité et une cohérence élevées. Nous évaluons plusieurs modèles encodeurs transformeurs à l'aide d'expériences inter-domaines avec MasakhaNER 2.0, et nous évaluons également l'effet des données few-shot intra-domaines à l'aide de YoNER et des configurations interlingues avec des jeux de données en anglais. Nos résultats montrent que les modèles centrés sur l'Afrique surpassent les modèles multilingues généraux pour le Yorùbá, mais que les performances inter-domaines diminuent considérablement, en particulier pour les blogs et les domaines cinématographiques. De plus, nous avons observé que les domaines formels étroitement liés, tels que les actualités et Wikipedia, se transfèrent plus efficacement. De plus, nous introduisons un nouveau modèle de langage spécifique au Yorùbá (OyoBERT) qui surpasse les modèles multilingues dans l'évaluation intra-domaine. Nous publions le jeu de données YoNER et les modèles OyoBERT pré-entraînés pour soutenir la recherche future sur le traitement automatique des langues pour le Yorùbá.

## Mots-clés

Reconnaissance d'entités nommées, langue peu dotée, TAL africain, NER multidomaine, Yorùbá

## 1. Introduction

La reconnaissance d'entités nommées (NER) est une tâche fondamentale de TAL qui identifie et classe les entités nommées (par exemple, nom personnel, organisations, lieux) dans un texte avec plusieurs applications en extraction d'information, systèmes de questions-réponses et reconnaissance automatique de la parole (Tjong Kim Sang and De Meulder, 2003; Yamada et al., 2020; Caubrière et al., 2020). Pour permettre une applicabilité large, les modèles de NER sont développés pour divers domaines (Weischedel et al., 2011), et les techniques pour faciliter une adaptation plus rapide à travers plusieurs domaines restent un domaine actif de recherche (Yang and Katiyar, 2020; Das et al., 2022b; Ashok and Lipton, 2023; Xue et al., 2024; Huang et al., 2025). Bien qu’il existe plusieurs ensembles de données multi-domaines disponibles pour les langues à ressources élevées telles que l’anglais, ils manquent souvent pour les langues à faibles ressources, où les ensembles de données existants sont généralement limités à Wikipédia ou aux domaines d’actualité (Palen-Michel et al., 2024).

Pour les langues à faibles ressources comme le Yorùbá, parlé par plus de 50 millions de personnes au Nigeria et dans les pays africains voisins, le NER est crucial pour l’extraction d’informations et joue également un rôle important dans la reconnaissance des noms et des concepts culturels africains qui ne sont souvent pas reconnus par les systèmes d’IA actuels (Olatunji et al., 2023). Récemment, des efforts ont été déployés pour créer des ensembles de données NER annotés par des humains pour le Yorùbá, mais ils sont principalement dans le domaine des « nouvelles » (Alabi et al., 2020; Adelani et al., 2021, 2022). En dehors des actualités, les autres données disponibles sont celles de WikiANN à partir de Wikipedia, cependant, les annotations sont créées automatiquement et ne comportent que 100 échantillons de test et quelques entités.

Dans cet article, nous développons le premier jeu de données NER multi-domaines en Yorùbá connu sous le nom de YoNER. YoNER couvre cinq domaines distincts, notamment: la Bible, les blogs, les films, la radiodiffusion et Wikipédia. Chaque domaine contient entre 800 et 1400 phrases collectées à partir de diverses sources par un locuteur natif du Yorùbá. Nous avons ensuite recruté trois locuteurs natifs pour l'annotation et le contrôle de la qualité. En nous appuyant sur YoNER, nous tentons de répondre aux questions de recherche suivantes : (1) Dans quelle mesure les données NER de l'actualité se transfèrent-elles à divers domaines ? (2) Dans quelle mesure de petites données intra-domaines, par exemple 200 phrases, peuvent-elles améliorer le transfert de domaine ? (3) Les modèles BERT monolingues améliorent-ils le transfert multi-domaines par rapport aux modèles BERT multilingues dans un contexte peu doté ? Pour répondre à la troisième question, nous avons pré-entraîné un nouveau modèle BERT pour le Yorùbá (Oyo-BERT) et comparé les performances avec les modèles BERT centrés sur l'Afrique tels que AfroXLMR (Alabi et al., 2022). Enfin, nous étendons cette évaluation à la langue anglaise pour voir si le même résultat est vrai, en comparant RoBERTa-Large anglais avec XLM-Roberta-Large.

Notre évaluation montre que l'adaptation du modèle NER à d'autres domaines est assez difficile, surtout pour les domaines Blog et Films, souvent avec moins d'entités. La meilleure adaptation a été de News à Wikipedia. De plus, l'adaptation à partir du domaine Yorùbá News a obtenu de meilleures performances que les données NER CoNLL en anglais, qui comptent presque deux fois plus de données d'entraînement, ce qui montre que la langue source et la proximité des domaines sources par rapport à la cible sont tout aussi importantes. Nous avons obtenu une meilleure adaptation en combinant les petites données intra-domaine de toutes les sources et le domaine News pour obtenir les résultats les plus impressionnants. Alors que le OyoBERT nouvellement développé semble atteindre de meilleures performances qu'AfroXLMR, il ne semble pas atteindre de meilleurs résultats de transfert inter-domaines.

## 2. Travaux connexes

La NER pour les langues peu dotées a récemment attiré une attention croissante, car le développement de modèles multilingues tels que mBERT (Devlin et al., 2019) et XLM-R (Conneau et al., 2020) a permis un apprentissage par transfert efficace entre les langues. Les systèmes NER traditionnels s’appuyaient fortement sur de grands ensembles de données annotés, qui sont rares pour la plupart des langues à faibles ressources. Les modèles de langage pré-entraînés multilingues ont aidé à combler cette lacune en transférant des connaissances des langues bien dotées pour créer des modèles compétitifs en configuration zero-shot et few-shot (Zhao et al., 2021; Adelani et al., 2021; Schmidt et al., 2022). Ces progrès ont ouvert de nouvelles possibilités pour les langues qui étaient auparavant mal desservies dans la recherche en TAL.

Dans le contexte africain avec plusieurs langues peu dotées, des progrès significatifs ont été réalisés grâce à des initiatives pilotées par la communauté visant à construire des jeux de données fondamentaux et des bancs d'essai. Le premier effort a été mené par Alabi et al. (2020) qui ont développé des données Yorùbá NER basées sur des articles de presse de Global Voices, avec 26K tokens. Le projet MasakhaNER (MasakhaNER 1.0 et MasakhaNER 2.0) a créé des ressources plus importantes (Adelani et al., 2021, 2022) avec 83K et 244K jetons (entre 3K et 10K phrases) respectivement. Les ensembles de données MasakhaNER représentent des ensembles de données NER de haute qualité annotés manuellement pour plus de 21 langues africaines du domaine des nouvelles, y compris le Yorùbá. Les autres ensembles de données NER disponibles sont WikiAnn (Pan et al., 2017) et NaijaNER (Oyewusi et al., 2021). Le premier est automatiquement annoté à partir de Wikipedia en projetant des annotations de l'anglais, cependant la taille est petite (ensemble de test de 100 phrases) tandis que le second est également basé sur le domaine de l'actualité mais ils ont élargi les types d'entités de quatre (PER, ORG, LOC et DATE) à 18 types d'entités couverts par OntoNotes (Weischedel et al., 2011). Les ensembles de données existants ne couvrent pas divers domaines, et nous abordons cette lacune dans le présent document.

Le NER interdomaine est un domaine de recherche actif, car les modèles entraînés sur un genre fonctionnent généralement mal sur les autres en raison de changements dans le vocabulaire et les distributions d’entités (Jia et al., 2019; Liu et al., 2021). Bien que des efforts aient été déployés pour développer de nouvelles méthodes et de nouveaux jeux de données afin de résoudre ce problème (Jia et al., 2019), la plupart d'entre eux se sont concentrés sur les langues bien dotées telles que l'anglais, laissant les langues peu dotées relativement sous-explorées et sous-représentées dans la recherche interdomaines sur le NER.

Notre travail contribue à cette ligne en fournissant des données multi-domaines annotées par des humains pour le Yorùbá, appelées YoNER. Étant donné YoNER, nous avons mené plusieurs expériences pour étudier le transfert inter-domaines à travers les domaines en utilisant plusieurs modèles de langage basés sur le transformeur.

## 3. Curation de corpus pour YoNER

## 3.1. Collecte des données

Nous avons compilé des textes en Yorùbá provenant de cinq domaines, en visant un style et un contenu variés. Nous nous sommes concentrés sur des domaines populaires couverts dans des travaux précédents tels que OntoNotes et WikiAnn: Bible, Blog, Radio, Wikipedia, Film. Pour les deux domaines, films et radio, avec lesquels nous étions moins familiers, nous avons collaboré avec un présentateur de nouvelles yoruba pour collecter des phrases. Plus de détails sur le processus de collecte de données sont fournis ci-dessous.

Bible : Nous avons recueilli des versets de la Bible yorùbá (corpus de Bible.com). En nous basant sur la familiarité des auteurs avec la Bible, nous avons choisi des livres et des chapitres qui contenaient plus d’entités telles que Genèse 10, Genèse 14, Exode 6, Nombres 1, Nombres 3, Nombres 26, Josué 12, Josué 18, I Samuel 8:1, I Samuel 22, II Samuel 5, I Rois 9, Néhémie 3, Esdras 2:1, Psaumes 87, Jérémie 25, Joël 3, Matthieu 2, Matthieu 23, Luc 2, Actes 6, Actes 15 et Actes 27.

Blogs : Nous avons sélectionné des articles et des commentaires de blogs et de forums en Yorùbá (par exemple Nairaland, des pages de médias sociaux et des blogs d’actualités en Yoruba). Ce domaine comprend le langage informel, l'argot et le mélange de codes possible.

Films : Nous avons recueilli des transcriptions de dialogues de films en Yorùbá (recueillis à partir de contenu sous-titré sur YouTube). Les dialogues des films contiennent souvent du Yorùbá conversationnel, des interjections, et peuvent omettre des signes diacritiques. Les phrases ont été recueillies à partir de quatre films pour le domaine cinéma. Les films sont Oleku, Apoti Eri, Jagunjagun et Owo Eje, tous obtenus à partir de YouTube et Netflix. Tous les films sauf Apoti Eri étaient en mélange de codes. Un présentateur Yorùbá a transcrit manuellement tous les films.

p03-01.png

Tableau 1 : Exemples d'entités nommées à travers des phrases issues de différents domaines du Yorùbá dans YoNER. (PER, ORG, LOC).

Radio : Nous avons recueilli des transcriptions et des enregistrements de stations de radio diffusant en Yorùbá. (par exemple, Tiwa-n-Tiwa, Fresh FM). Cela inclut des bulletins d'information et des émissions de discussion, mêlant parole formelle et familière.

Wikipédia (Wiki): Nous utilisons les articles de Wikipédia en Yorùbá obtenus à partir de HuggingFace. Ce domaine est encyclopédique et couvre un large éventail de sujets mais utilise un style d'écriture formel.

Le tableau 1 présente un exemple de phrase pour chaque domaine couvert dans YoNER, ainsi que les annotations correspondantes. Les exemples incluent des noms propres et des lieux annotés provenant de différents domaines, tels qu'une liste de noms bibliques dans le domaine Bible et la mention d'une figure politique nigériane dans un blog.

Séparation des données Après le nettoyage et la segmentation en phrases des données collectées, les phrases ont été divisées en sous-ensembles avec des comptes finaux de 200 pour l'entraînement, 100 pour le développement, et les phrases restantes pour les tests (allant de 500 à 1 128 phrases de test par domaine). Au total, le corpus contient 5 148 phrases (100 795 tokens) réparties sur les différents domaines. Le tableau 2 présente les statistiques de l'ensemble de données.

## 3.2. Processus d'annotation

Nous avons recruté trois locuteurs natifs du Yorùbá (qui sont également auteurs de cet article) pour annoter les phrases collectées de divers domaines. L'annotation a été réalisée via la plateforme d'annotation Human Signal (anciennement Label Studio). Les annotateurs ont été entraînés sur les guides d'annotation NER utilisés par MasakhaNER (Adelani et al., 2021) pour étiqueter chaque token pour trois types d'entités : PER (personne), LOC (lieu), et ORG (organisation). Nous avons utilisé le schéma IOB2 pour les segments : chaque token est étiqueté avec B-, I-, ou O (en dehors de toute entité).

p03-02.png

Tableau 2 : Statistiques du jeu de données YoNER par domaine.

Chaque phrase a été annotée indépendamment par les trois annotateurs.

Concordance inter-juges Après l'étiquetage, nous avons calculé la concordance inter-juges en utilisant le Kappa de Fleiss à deux niveaux : le niveau token (en ignorant les différences B/I, juste si chaque token est étiqueté comme une entité ou non) et le niveau entité (en traitant chaque segment contigu comme une annotation d'entité). Les résultats du tableau 3 montrent un accord substantiel au niveau du token (k=0.71–0.88) mais beaucoup plus faible au niveau de l'entité (k=0.30–0.61). Cet écart indique que les annotateurs étaient souvent d'accord sur les mots qui sont des entités, mais étaient davantage en désaccord sur les limites exactes des segments (un problème courant en NER). Les désaccords ont été résolus par un vote majoritaire (ou une discussion lorsque les trois annotateurs différaient) pour produire les étiquettes définitives étalon-or.

p04-01.png

Tableau 3: Accord inter-annotateurs (Fleiss' κ) à travers les domaines NER Yoruba.

Le jeu de données final annoté est donc des données Yoruba NER de haute qualité dans cinq domaines. La figure 1 montre les comptes d'entités à travers chaque domaine. À travers tous les domaines, les entités PER sont les plus fréquentes, tandis que les entités ORG sont rares, apparaissant principalement dans les données de Radio et de Wikipedia.

## 4. Configuration expérimentale

Compte tenu de l'ensemble de données YoNER créé, dans cette section, nous décrivons notre configuration expérimentale conçue pour répondre aux questions de recherche posées précédemment.

## 4.1. Transfert interdomaines de la NER des actualités

Pour répondre à la première question de recherche, « À quel point les données NER d'actualité se transfèrent-elles à des domaines divers ? », nous avons entraîné des modèles NER sur des données du domaine de l'actualité et les avons évalués sur d'autres domaines. Plus précisément, nous avons affiné plusieurs modèles transformeurs multilingues sur la partie Yorùbá du jeu de données MasakhaNER 2.0 (Adelani et al., 2022), qui se compose principalement de textes d'actualités. Nous avons choisi MasakhaNER 2.0 en raison de sa taille modérément grande (plus de 6 000 phrases d'entraînement) et de sa riche collection d'entités géographiques et culturelles africaines, ce qui en fait un domaine source approprié pour évaluer le transfert inter-domaines en yorùbá. Les modèles résultants ont ensuite été évalués sur les sous-ensembles de test de chaque domaine du jeu de données YoNER.

Modèles : Les PLMs multilingues sélectionnés incluent AfriBERTa (Ogueji et al., 2021), AfriBERTa-V2 (Oladipo, 2024), mBERT (Devlin et al., 2019), XLM-R (base et large ; (Conneau et al., 2020)), et AfroXLMR (base, large, et large-76L ; (Alabi et al., 2022 ; Adelani et al., 2024)).

## 4.2. Impact des petites données intra-domaine sur le transfert de NER

Pour répondre à la deuxième question de recherche, « À quel point de petites données spécifiques au domaine (par exemple, 200 phrases) peuvent-elles améliorer le transfert de domaine ? », nous avons affiné le meilleur modèle de base issu de l'expérience précédente sur la division d'entraînement de chaque domaine dans YoNER. Les modèles résultants ont ensuite été évalués à la fois dans le domaine et hors domaine pour évaluer comment une petite quantité de données spécifiques au domaine affecte les performances NER dans divers domaines de texte. Pour fournir une référence interlingue à des fins de comparaison, nous avons également inclus des jeux de données de NER en anglais couvrant des domaines similaires à ceux de YoNER. Plus précisément, nous avons utilisé CoNLL et WikiAnn (Pan et al., 2017) pour les domaines Actualités et Wikipédia, respectivement, tandis que, à partir du jeu de données OntoNotes (Weischedel et al., 2011), nous avons sélectionné les conversations radiodiffusées et les blogs web pour représenter les domaines Radio et Blogs. Dans ce cas, toutes les données disponibles en anglais pour chaque domaine ont été utilisées pour l'entraînement, et le domaine de la Bible n'a été inclus que dans la phase d'évaluation, car aucune donnée d'entraînement correspondante en anglais n'était disponible. En outre, tous les ensembles de données anglais ont été traités pour n'avoir que PER, LOC et ORG comme types d'entités, tous les autres types d'entités ont été changés en O, sauf pour OntoNotes où nous avons changé GPE en LOC.

p04-02.png

Figure 1: Fréquence des types d'entités par domaine dans l'ensemble de données YoNER.

## 4.3. Modèles monolingues vs. modèles multilingues pour le transfert multi-domaines

Des recherches antérieures ont montré que les modèles transformeurs multilingues sous-performent souvent par rapport à leurs homologues monolingues à travers différentes langues (Rönnqvist et al., 2019; Pyysalo et al., 2021). Nous étudions cette observation dans notre troisième question de recherche. Pour répondre à la question « Les modèles BERT monolingues améliorent-ils le transfert multidomaine par rapport aux modèles BERT multilingues? », nous comparons des modèles de reconnaissance d'entités nommées (NER) entraînés en anglais à l'aide de RoBERTa (un modèle monolingue) avec XLM-R (un modèle multilingue). Pour le Yorùbá, comme aucun modèle monolingue bien établi n'est disponible mais que des modèles multilingues existent, nous développons un modèle BERT pour le Yorùbá, comme décrit dans la section 4.4. Nous avons affiné le modèle BERT sur chaque domaine individuel et l'avons évalué sur l'ensemble de tests correspondant, comparant les résultats à l'affinement sur une combinaison des cinq domaines simultanément. Pour les expériences YoNER, nous avons comparé BERT avec AfroXLMR-large-76L sous cette configuration. Nous avons reproduit la même procédure pour l'anglais également. Pour reproduire un contexte peu doté similaire à celui de YoNER, où nous avions seulement 200 exemples d'entraînement par domaine, nos premières expériences sur les jeux de données en anglais ont montré qu'environ 1 000 exemples et des phrases relativement longues étaient nécessaires pour obtenir des scores F1 intra-domaine raisonnables. Par conséquent, pour l'expérience en anglais, nous avons sélectionné aléatoirement 1 000 phrases de CoNLL, WikiAnn et OntoNotes (comme décrit dans la section précédente) contenant plus de cinq tokens, et comparé RoBERTa-large avec XLMR-large.

p05-01.png

Tableau 4: Évaluation des modèles OyoBERT et d'autres bases de référence multilingues sur quatre tâches de classification au niveau des séquences et deux tâches de classification au niveau des jetons pour le Yorùbá.

## 4.4. Pré-entraînement d'Oyo-BERT

Pour répondre à la troisième question, nous avons pré-entraîné un modèle BERT pour le Yorùbá. Nous avons entraîné un modèle BERT avec un objectif de suppression de tokens (Hou et al., 2022) — où les tokens non importants sont supprimés dans la couche intermédiaire mais sont ensuite repris par la dernière couche afin que le modèle produise toujours des séquences de longueur complète. Nous utilisons une implémentation open-source. Le modèle BERT a été entraîné sur un TPU v3-8 de Google Cloud en moins de 24 heures.

Les données de pré-entraînement sont basées sur le sous-ensemble Yorùbá de mC4—corpus de pré-entraînement pour mT5 (Xue et al., 2021) (153MB), MT560 (Gowda et al., 2021) (59MB), la partie Yorùbá de Wikipedia (11MB), et un certain nombre de sources d'actualités sélectionnées telles que BBC Yorùbá (15MB), Alaroye (10MB), Awinkoko (7MB), et Asejere (2MB). La taille totale des données monolingues était d'environ 347MB.

Pour augmenter encore les données d'entraînement, nous exploitons les données synthétiques obtenues par la traduction automatique de contenus supplémentaires pour l'anglais, de manière similaire à la façon dont AfroXLMR-76L a été créé (Adelani et al., 2024) – où les langues de moins de 10 Mo exploitent les données générées par la TA à partir de NLLB-200 (600 M de paramètres) (NLLB-Team et al., 2022). Ici, nous avons traduit plus de 1 Go de textes en anglais issus de WURA (Oladipo et al., 2023) – un corpus africain de haute qualité contenant de l'anglais-yorùbá avec NLLB (600M) (NLLB Team et al., 2024). Cela a augmenté l'ensemble du corpus de pré-entraînement à plus de 1,93 Go.

Les modèles résultants sont entraînés pour deux tailles de modèle: L'OyoBERT-base a la même configuration que BERT-base tandis que l'OyoBERT-Large a la même configuration que BERT-large. Le BERT entraîné sans données TA est appelé YoBERT.

## 4.5. Hyperparamètres du modèle

Pour toutes les expériences de réglage fin NER, nous avons adapté une base de code open-source. Nous avons utilisé une longueur de séquence maximale de 256, une taille de lot de 32, un taux d'apprentissage de 5e-5, et avons entraîné pendant 50 époques. Pour l'évaluation, nous rapportons le score F1 micro-moyenné.

## 5. Résultat et Discussion

Dans cette section, nous présentons les résultats de nos expériences, en commençant par l'évaluation des nouveaux PLMs créés pour le Yorùbá. Nous abordons ensuite les questions de recherche énoncées précédemment.

## 5.1. Comment OyoBERT s’acquitte-t-il d’un large éventail de tâches?

Ici, nous avons comparé la performance des modèles BERT Yorùbá nouvellement entraînés (YoBERT, OyoBERT-base et OyoBERT-large) à des lignes de base multilingues bien établies telles que AfriBERTa (Ogueji et al., 2021), AfroXLMR (Alabi et al., 2022) et AfroXLMR-76L (Adelani et al., 2024) couvrant respectivement 11, 20 et 76 langues, y compris le Yorùbá.

Nous avons évalué sur six jeux de données représentatifs de TAL, y compris SIB-200 (Adelani et al., 2024) (un jeu de données de classification de sujets pour catégoriser des phrases), MasakhaNEWS (Adelani et al., 2023) (une classification de sujets d'articles de presse pour catégoriser des articles de presse), AfriSenti (Muhammad et al., 2023) (un jeu de données de classification de sentiments sur Twitter), NollySenti (Shode et al., 2023) (un jeu de données de classification de sentiments sur des films), MasakhaNER (Adelani et al., 2021) (pour NER), et MasakhaPOS (Dione et al., 2023) (pour l'étiquetage morpho-syntaxique).

p06-01.png

Tableau 5 : score F1 (%) pour le transfert interdomaines vers le jeu de données YoNER à partir du domaine News. Les scores sont calculés sur cinq exécutions. Tous les modèles sont ajustés sur la partie d'entraînement de MasakhaNER 2.0.

p06-02.png

Figure 2 : Évaluation interdomaine du modèle NER entraîné sur chaque domaine YoNER et sur des jeux de données NER anglais spécifiques au domaine. Les modèles entraînés en anglais sont évalués sur les domaines YoNER pour évaluer le transfert interlingue. Moyenne sur 5 exécutions.

Le tableau 4 montre l'évaluation moyenne d'OyoBERT sur six tâches. La première observation est qu'il surpasse le YoBERT d'environ +3 points, ce qui montre l'avantage de plus de données, en particulier des données synthétiques générées par des modèles de TA. Sans surprise, le plus grand OyoBERT-large a obtenu de meilleurs résultats que le OyoBERT-base. Comparativement aux bases de référence solides, OyoBERT-base avec seulement 110M paramètres a mieux fonctionné que AfriBERTa avec 126M paramètres. De même, OyoBERT-large avec seulement 337M paramètres a obtenu de meilleures performances globales que les modèles AfroXLMR-76L avec 550M paramètres. En général, OyoBERT a une performance comparable ou meilleure sur les tâches de classification de séquence, cependant, il a du mal avec la tâche de classification de token comme la NER, où AfroXLMR-large et AfroXLMR-76 ont obtenu une performance supérieure de +1.9 et +1.0.

Dans l'ensemble, OyoBERT-large est le premier modèle d'encodeur monolingue puissant pour le Yorùbá, avec des performances comparables à celles des autres modèles centrés sur l'Afrique, mais il fonctionne légèrement moins bien sur la NER.

## 5.2. Dans quelle mesure les données NER d'actualité sont-elles transférées vers divers domaines ?

Le tableau 5 présente les résultats obtenus pour tous les modèles lorsqu'ils sont ajustés sur MasakhaNER 2.0 et évalués sur chaque domaine de YoNER, y compris l'ensemble de test MasakhaNER 2.0, désigné par "News". Globalement, bien que tous les modèles aient obtenu au moins 84 % de score F1 lorsque le modèle News a été évalué sur son ensemble de test correspondant, nous avons observé une baisse du score F1 dans tous les autres domaines de YoNER. En particulier, AfroXLMR-large-76L a obtenu la moyenne F1 la plus élevée, atteignant 88,04% sur News. Les meilleurs domaines suivants étaient Bible et Wikipedia, avec un score de 77,22% et 77,88%, respectivement, ce qui représente une baisse de près de 11%. Les domaines Blog et Films ont affiché les performances inter-domaines les plus faibles du modèle News, avec des scores F1 de 59,07 % et 50,69 %, respectivement. Cela est également cohérent avec le fait que Blog et Films sont les domaines avec le moins d'entités annotées (comme le montre la Figure 1).

En outre, un examen de la performance moyenne de tous les modèles montre que, bien que beaucoup soient multilingues, à l'exception d'OyoBERT, les modèles centrés sur l'Afrique fonctionnent toujours mieux pour le transfert interdomaine, tandis que mBERT et XLM-R (base et grand) sont les modèles les moins performants. Nous attribuons la faible performance de XLM-R au fait que le Yorùbá ne faisait pas partie de ses langues de pré-entraînement, alors que pour mBERT, la partie Yorùbá est basée sur Wikipédia qui compte moins de 30k articles.

Dans l'ensemble, les modèles centrés sur l'Afrique surpassent les modèles multilingues généraux pour le Yorùbá, mais la performance interdomaines chute considérablement, surtout pour Blog et Films.

## 5.3. Dans quelle mesure de petites données intra-domaine peuvent-elles améliorer le transfert de domaine ?

La figure 2a montre la performance inter-domaines des modèles NER entraînés sur chaque domaine dans YoNER, basée sur AfroXLMR-large-76L, le meilleur modèle de l'expérience précédente. La figure comprend également les résultats du tableau 4 et l'évaluation des modèles YoNER sur MasakhaNER 2.0. La diagonale de la figure représente la performance intra-domaine. Comme observé, Bible a la plus haute performance intra-domaine avec 84,9 %, suivie de Radio et Wikipedia avec 50,8 % et 50,3 %, respectivement, tandis que Blog et Films présentent la plus faible performance intra-domaine.

En ce qui concerne le transfert inter-domaines, mis à part News (MasakhaNER 2.0), Wikipédia est le meilleur domaine source, suivi de Bible et Radio. Le meilleur domaine cible est la Bible, suivi de Wikipédia et de Radio. Cependant, tous les domaines YoNER échouent à transférer efficacement vers le domaine News, même si le modèle News transfère significativement mieux vers ces domaines. Nous attribuons cela à la grande taille d'entraînement de MasakhaNER 2.0, qui donne au modèle News une forte performance à la fois intra-domaine et inter-domaines.

Dans l'ensemble, des domaines étroitement liés tels que News et Wikipedia, avec des textes rédigés de manière formelle, se transfèrent mieux entre eux.

## 5.4. Dans quelle mesure le transfert interlingue se compare-t-il au transfert inter-domaines ?

La figure 2b montre le résultat de l'expérience interlingue. Pour le transfert interlingue à partir de jeux de données en anglais, CoNLL, WB et BC n'ont pas obtenu les meilleurs résultats lorsqu'ils ont été transférés vers leurs domaines correspondants en Yorùbá (News, Blog et Radio), seul WikiAnn transférant le mieux vers Wikipedia. En considérant le transfert interlingue inter-domaines, en moyenne, CoNLL et BC étaient les meilleurs domaines sources, tandis que WB obtenait le score F1 le plus bas. En tant que domaines cibles, Wikipedia et Radio ont atteint les performances les plus élevées, tandis que Blog et Films étaient les cibles les moins performantes. Bien que Bible ne soit pas le meilleur domaine cible en moyenne, il a obtenu les scores F1 les plus élevés spécifiquement à partir de CoNLL et BC comme domaines sources. Dans plusieurs cas, le transfert interlingue à partir de jeux de données en anglais surpasse l'entraînement sur seulement 200 exemples intra-domaine de YoNER, tant pour les évaluations intra-domaine que interdomaine. De grandes données pour le transfert interlingue peuvent être plus efficaces que les petites données intra-domaine disponibles.

p07-01.png

Tableau 6 : score F1 (%) pour l'évaluation intra-domaine de chacun des domaines de YoNER. La moyenne est calculée sur 5 exécutions.

p07-02.png

Tableau 7 : score F1 (%) pour l'évaluation intra-domaine de chacun des domaines en anglais. La moyenne est calculée sur 5 exécutions.

Cependant, lorsque nous comparons l'ajustement fin sur de grandes données NER de nouvelles en Yorùbá (MasakhaNER 2.0) avec 6,8K phrases et les données NER de nouvelles en anglais (CoNLL03) avec 14,9K, nous avons constaté que la première configuration était plus efficace pour s'adapter à d'autres domaines, atteignant une performance moyenne de 70,6 (Figure 2a) tandis que l'anglais vers d'autres domaines a atteint 64,9 (+5,7 points d'amélioration). Cette découverte montre que le transfert au sein de la même langue est plus facile que depuis une autre langue, malgré la différence de domaines.

Globalement, le transfert interdomaine au sein de la même langue est plus efficace que le transfert interlingue, surtout avec de grandes données sources d'entraînement.

## 5.5. Les modèles BERT monolingues améliorent-ils le transfert multi-domaines par rapport aux modèles BERT multilingues dans un contexte peu doté ?

Le tableau 6 montre les performances intra-domaine et multi-domaine des jeux de données YoNER, en comparant OyoBERT-large et AfroXLMR-large-76L. Nous avons observé que, lors de l'évaluation intra-domaine, le modèle spécifique à la langue surpasse en moyenne le modèle multilingue. En examinant les résultats intra-domaine individuels, OyoBERT surpasse AfroXLMR dans les domaines culturellement spécifiques tels que Films et Radio, mais est moins compétitif sur Bible et Wiki, qui ne sont pas des domaines culturellement spécifiques. Pour l'évaluation multi-domaines, AfroXLMR semble bénéficier d'une exposition à plus de données et, en moyenne, surpasse OyoBERT; cependant, il est toujours sous-performant dans le domaine des films. Cela souligne que les modèles spécifiques à la langue peuvent être compétitifs dans certains contextes, en particulier dans des domaines culturellement spécifiques.

En reproduisant cette même expérience en anglais et dans des ensembles de données en anglais, en comparant RoBERTa-large et XLM-R-large (comme le montre le tableau 7), nous avons observé des résultats similaires à ceux de YoNER. Les résultats montrent que, pour l'évaluation intra-domaine, le modèle spécifique à la langue RoBERTa-large surpasse son équivalent multilingue. Cependant, sous la configuration multidomaine, XLM-R-large gagne un avantage, probablement en raison de son exposition à un éventail plus large de données d'entraînement.

Dans l'ensemble, en régime de faible quantité de données, BERT monolingue est plus bénéfique pour le transfert inter-domaines, cependant avec plus de données d'entraînement, les modèles basés sur BERT multilingue l'emportent.

## 6. Sur quels types d'entités les modèles ont-ils tendance à être peu performants ?

Pour répondre à cette question, nous avons examiné les scores F1 par type d'entité pour les modèles multidomaines décrits à la section 5.5 et présentés dans le tableau 8. Nos résultats montrent que pour OyoBERT et AfroXLMR-large, le type d'entité ORG a systématiquement le score F1 le plus faible. En outre, pour les domaines Bible et Films, il n'y a pas d'entités ORG dans l'ensemble de données, comme illustré dans la figure 1. Nous avons également constaté que pour les domaines Blog et Radio, les modèles réussissent mieux à identifier les entités LOC que les autres types, alors que pour la Bible et Wikipédia, les modèles ont tendance à obtenir de meilleurs résultats sur les entités PER.

Dans l'ensemble, ces résultats soulignent que la performance du modèle varie considérablement selon les domaines et les types d'entités, avec une faiblesse constante dans la reconnaissance des entités ORG.

## 7. Conclusion

Dans cet article, nous présentons YoNER, un jeu de données NER multi-domaines annoté par des humains en Yorùbá qui étend la couverture des entités au-delà des actualités et de Wikipedia. L’ensemble de données comprend environ 5 000 phrases et 100 000 jetons collectés à partir de cinq domaines, notamment la Bible, les blogs, les films, la radio et Wikipédia, et les annotant pour les personnes, les organisations et les entités de localisation. Nous évaluons plusieurs modèles encodeurs transformeurs à l'aide d'expériences inter-domaines avec MasakhaNER 2.0, et nous évaluons également l'effet des données few-shot intra-domaines en utilisant YoNER et des configurations interlingues avec des jeux de données en anglais. Nos résultats montrent que les modèles centrés sur l'Afrique surpassent les modèles multilingues généraux pour le Yorùbá, mais que les performances inter-domaines diminuent considérablement, en particulier pour les blogs et les domaines cinématographiques. De plus, nous avons observé que les domaines formels étroitement liés, tels que les actualités et Wikipedia, se transfèrent plus efficacement.

p08-01.png

Tableau 8 : score F1 (%) pour l'entraînement multi-domaines sur YoNER. La moyenne est calculée sur 5 exécutions.

Étant donné la petite taille de la partie d'entraînement dans YoNER, un aspect que nous n'avons pas exploré mais qui reste important est le NER few-shot. Cependant, de nombreuses approches récentes de l'apprentissage few-shot nécessitent un modèle spécifique à la langue (Ding et al., 2021; Das et al., 2022a). Dans cet article, nous avons créé un modèle spécifique au Yoruba dans OyoBERT, et nous espérons que les travaux futurs s'appuieront sur celui-ci et sur YoNER pour faire progresser la recherche sur la NER few-shot pour le Yorùbá et d'autres langues africaines peu dotées.

## 8. Limitation

Dans cet article, nous présentons YoNER, un ensemble de données NER multi-domaines de taille modérée couvrant cinq domaines. Trois de ces domaines contiennent peu ou pas d'entités ORG en raison de leur nature, et aucun n'inclut d'entités DATE. Nous espérons que les travaux futurs pourront étendre YoNER à des domaines supplémentaires et à une gamme plus large de types d'entités. Nous n'avons pas évalué les grands modèles de langage, qui sont maintenant omniprésents et d'usage général, et nous espérons que les travaux futurs exploreront leur performance sur YoNER.

Enfin, une limite de ce travail est que les modèles d'encodeur Yorùbá pré-entraînés ont été entraînés sur des corpus relativement petits, y compris des textes traduits. Bien qu'ils obtiennent de fortes performances sur les tâches en aval évaluées, nous ne réalisons pas une analyse approfondie de la qualité de leur pré-entraînement ou de leurs représentations, ce qui serait nécessaire pour comprendre pleinement leurs capacités. Les travaux futurs devraient donc examiner les propriétés capturées par ces représentations, évaluer les biais potentiels introduits par les données traduites et explorer la mise à l'échelle du pré-entraînement avec des corpus Yorùbá plus grands et plus divers. De telles études fourniraient une image plus claire de la capacité de généralisation des modèles et de leur pertinence pour des applications plus larges en aval.

## 9. Remerciements

David Adelani remercie le Conseil de recherches en sciences naturelles et en génie (CRSNG) du Canada, IVADO et le Fonds d'excellence en recherche « Le Canada d'abord » pour leur financement.

## Notes

1 Nous publions YoNER publiquement sur Hugging Face.

2 Nous publions publiquement les modèles OyoBERT : YoBERT-base, OyoBERT-base, OyoBERT-large.

3 https://huggingface.co/datasets/wikimedia/wikipedia

4 https://github.com/stefan-it/model-garden-lms

5 Il est important de noter que le Yorùbá n'a pas utilisé de données synthétiques dans AfroXLMR car il dispose de plus de 300 Mo

6 https://github.com/masakhane-io/masakhane-ner/tree/main/MasakhaNER2.0

## 10. Références bibliographiques

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Selasi Osei, et al. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. Sib-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure FP Dossou, Akintunde Oladipo, Doreen Nixdorf, et al. 2023. Masakhanews: News topic classification for african languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jesujoba Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Ifeoluwa Adelani, and Cristina España-Bonet. 2020. Massive vs. curated embeddings for low-resourced languages: The case of yorùbá and twi. In Proceedings of the Twelfth Language Resources and Evaluation Conference (LREC), pages 2754–2762, Marseille, France.

Dhananjay Ashok and Zachary C Lipton. 2023. Promptner: Prompting for named entity recognition. arXiv preprint arXiv:2305.15444.

Antoine Caubrière, Sophie Rosset, Yannick Estève, Antoine Laurent, and Emmanuel Morin. 2020. Where are we in named entity recognition from speech? In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4514–4520, Marseille, France. European Language Resources Association.

Sarkar Snigdha Sarathi Das, Arzoo Katiyar, Rebecca Passonneau, and Rui Zhang. 2022a. CONTaiNER: Few-shot named entity recognition via contrastive learning. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6338–6353, Dublin, Ireland. Association for Computational Linguistics.

Sarkar Snigdha Sarathi Das, Arzoo Katiyar, Rebecca J Passonneau, and Rui Zhang. 2022b. Container: Few-shot named entity recognition via contrastive learning. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6338–6353.

Ning Ding, Guangwei Xu, Yulin Chen, Xiaobin Wang, Xu Han, Pengjun Xie, Haitao Zheng, and Zhiyuan Liu. 2021. Few-NERD: A few-shot named entity recognition dataset. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3198–3213, Online. Association for Computational Linguistics.

Cheikh M Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, et al. 2023. Masakhapos: Part-of-speech tagging for typologically diverse african languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900.

Thamme Gowda, Zhao Zhang, Chris Mattmann, and Jonathan May. 2021. Many-to-English machine translation tools, data, and pretrained models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing: System Demonstrations, pages 306–316, Online. Association for Computational Linguistics.

Le Hou, Richard Yuanzhe Pang, Tianyi Zhou, Yuexin Wu, Xinying Song, Xiaodan Song, and Denny Zhou. 2022. Token dropping for efficient BERT pretraining. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3774–3784, Dublin, Ireland. Association for Computational Linguistics.

Li Huang, Haowen Liu, Qiang Gao, Jiajing Yu, Guisong Liu, and Xueqin Chen. 2025. Adversityaware few-shot named entity recognition via augmentation learning. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 39, pages 24132–24140.

Chen Jia, Xiaobo Liang, and Yue Zhang. 2019. Cross-domain NER using cross-domain language modeling. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2464–2474, Florence, Italy. Association for Computational Linguistics.

Zhengbao Liu, Yichong Xu, Tianyi Yu, Wenlong Dai, Ziwei Ji, Samuel Cahyawijaya, Pascale Fung, et al. 2021. Crossner: Evaluating cross-domain named entity recognition. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 35, pages 13452–13460, Virtual.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, et al. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981.

NLLB-Team, Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

NLLB Team et al. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Tobi Olatunji, Tejumade Afonja, Bonaventure FP Dossou, Atnafu Lambebo Tonja, Chris Chinenye Emezue, Amina Mardiyyah Rufai, and Sahib Singh. 2023. Afrinames: Most asr models. In Proc. Interspeech 2023, pages 5077–5081.

Chester Palen-Michel, Maxwell Pickering, Maya Kruse, Jonne Sälevä, and Constantine Lignos. 2024. Openner 1.0: Standardized open-access named entity recognition datasets in 50+ languages. arXiv preprint arXiv:2412.09587.

Sampo Pyysalo, Jenna Kanerva, Antti Virtanen, and Filip Ginter. 2021. WikiBERT models: Deep transfer learning for many languages. In Proceedings of the 23rd Nordic Conference on Computational Linguistics (NoDaLiDa), pages 1–10, Reykjavik, Iceland (Online). Linköping University Electronic Press, Sweden.

Samuel Rönnqvist, Jenna Kanerva, Tapio Salakoski, and Filip Ginter. 2019. Is multilingual BERT fluent in language generation? In Proceedings of the First NLPL Workshop on Deep Learning for Natural Language Processing, pages 29–36, Turku, Finland. Linköping University Electronic Press.

Fabian David Schmidt, Ivan Vulić, and Goran Glavaš. 2022. Don't stop fine-tuning: On training regimes for few-shot cross-lingual transfer with multilingual language models. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 10725–10742, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Iyanuoluwa Shode, David Ifeoluwa Adelani, Jing Peng, and Anna Feldman. 2023. Nollysenti: Leveraging transfer learning and machine translation for nigerian movie sentiment classification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 986–998.

Erik F. Tjong Kim Sang and Fien De Meulder. 2003. Introduction to the CoNLL-2003 shared task: Language-independent named entity recognition. In Proceedings of the Seventh Conference on Natural Language Learning at HLT-NAACL 2003, pages 142–147.

Ralph Weischedel, Eduard Hovy, Mitchell Marcus, Martha Palmer, Robert Belvin, Sameer Pradhan, Lance Ramshaw, and Nianwen Xue. 2011. Ontonotes: A large training corpus for enhanced processing. Handbook of Natural Language Processing and Machine Translation. Springer, 3(3):3–4.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Xiaojun Xue, Chunxia Zhang, Tianxiang Xu, and Zhendong Niu. 2024. Robust few-shot named entity recognition with boundary discrimination and correlation purification. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 38, pages 19341–19349.

Ikuya Yamada, Akari Asai, Hiroyuki Shindo, Hideaki Takeda, and Yuji Matsumoto. 2020. LUKE: Deep contextualized entity representations with entity-aware self-attention. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6442–6454, Online. Association for Computational Linguistics.

Yi Yang and Arzoo Katiyar. 2020. Simple and effective few-shot named entity recognition with structured nearest neighbor learning. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6365–6375.

Mengjie Zhao, Yi Zhu, Ehsan Shareghi, Ivan Vulić, Roi Reichart, Anna Korhonen, and Hinrich Schütze. 2021. A closer look at few-shot crosslingual transfer: The choice of shots matters. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5751–5767, Online. Association for Computational Linguistics.

## 11. Références des ressources linguistiques

Adelani, David Ifeoluwa and Abbott, Jade and Neubig, Graham and D'souza, Daniel and Kreutzer, Julia and Lignos, Constantine and Palen-Michel, Chester and Buzaaba, Happy and Rijhwani, Shruti and Ruder, Sebastian and Mayhew, Stephen and Azime, Israel Abebe and Muhammad, Shamsuddeen H. and Emezue, Chris Chinenye and Nakatumba-Nabende, Joyce and Ogayo, Perez and Anuoluwapo, Aremu and Gitau, Catherine and Mbaye, Derguene and Alabi, Jesujoba and Yimam, Seid Muhie and Gwadabe, Tajuddeen Rabiu and Ezeani, Ignatius and Niyongabo, Rubungo Andre and Mukiibi, Jonathan and Otiende, Verrah and Orife, Iroro and David, Davis and Ngom, Samba and Adewumi, Tosin and Rayson, Paul and Adeyemi, Mofetoluwa and Muriuki, Gerald and Anebi, Emmanuel and Chukwuneke, Chiamaka and Odu, Nkiruka and Wairagala, Eric Peter and Oyerinde, Samuel and Siro, Clemencia and Bateesa, Tobius Saul and Oloyede, Temilola and Wambui, Yvonne and Akinode, Victor and Nabagereka, Deborah and Katusiime, Maurice and Awokoya, Ayodele and MBOUP, Mouhamadane and Gebreyohannes, Dibora and Tilaye, Henok and Nwaike, Kelechi and Wolde, Degaga and Faye, Abdoulaye and Sibanda, Blessing and Ahia, Orevaoghene and Dossou, Bonaventure F. P. and Ogueji, Kelechi and DIOP, Thierno Ibrahima and Diallo, Abdoulaye and Akinfaderin, Adewale and Marengereke, Tendai and Osei, Salomey. 2021. MasakhaNER: Named Entity Recognition for African Languages. MIT Press.

Adelani, David Ifeoluwa and Liu, Hannah and Shen, Xiaoyu and Vassilyev, Nikita and Alabi, Jesujoba O. and Mao, Yanke and Gao, Haonan and Lee, En-Shiun Annie. 2024. SIB-200: A Simple, Inclusive, and Big Evaluation Dataset for Topic Classification in 200+ Languages and Dialects. Association for Computational Linguistics.

Adelani, David Ifeoluwa and Neubig, Graham and Ruder, Sebastian and Rijhwani, Shruti and Beukman, Michael and Palen-Michel, Chester and Lignos, Constantine and Alabi, Jesujoba O. and Muhammad, Shamsuddeen H. and Nabende, Peter and Dione, Cheikh M. Bamba and Bukula, Andiswa and Mabuya, Rooweither and Dossou, Bonaventure F. P. and Sibanda, Blessing and Buzaaba, Happy and Mukiibi, Jonathan and Kalipe, Godson and Mbaye, Derguene and Taylor, Amelia and Kabore, Fatoumata and Emezue, Chris Chinenye and Aremu, Anuoluwapo and Ogayo, Perez and Gitau, Catherine and Munkoh-Buabeng, Edwin and Memdjokam Koagne, Victoire and Tapo, Allahsera Auguste and Macucwa, Tebogo and Marivate, Vukosi and Mboning, Elvis and Gwadabe, Tajuddeen and Adewumi, Tosin and Ahia, Orevaoghene and Nakatumba-Nabende, Joyce and Mokono, Neo L. and Ezeani, Ignatius and Chukwuneke, Chiamaka and Adeyemi, Mofetoluwa and Hacheme, Gilles Q. and Abdulmumin, Idris and Ogundepo, Odunayo and Yousuf, Oreen and Moteu Ngoli, Tatiana and Klakow, Dietrich. 2022. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition. Association for Computational Linguistics.

Alabi, Jesujoba and Adelani, David Ifeoluwa and Mosbach, Marius and Klakow, Dietrich. 2022. Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning.

Conneau, Alexis and Khandelwal, Kartikay and Goyal, Naman and Chaudhary, Vishrav and Wenzek, Guillaume and Guzmán, Francisco and Grave, Edouard and Ott, Myle and Zettlemoyer, Luke and Stoyanov, Veselin. 2020. Unsupervised Cross-lingual Representation Learning at Scale. Association for Computational Linguistics.

Devlin, Jacob and Chang, Ming-Wei and Lee, Kenton and Toutanova, Kristina. 2019. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. Association for Computational Linguistics.

Ogueji, Kelechi and Zhu, Yuxin and Lin, Jimmy. 2021. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. Association for Computational Linguistics.

Oladipo, Akintunde. 2024. Scaling pre-training data and language models for african languages. University of Waterloo.

Wuraola Fisayo Oyewusi, Olubayo Adekanmbi, Ifeoma Okoh, Vitus Onuigwe, Mary Idera Salami, Opeyemi Osakuade, Sharon Ibejih, and Usman Abdullahi Musa. 2021. Naijaner: Comprehensive named entity recognition for 5 nigerian languages. arXiv preprint arXiv:2105.00810.

Pan, Xiaoman and Zhang, Boliang and May, Jonathan and Nothman, Joel and Knight, Kevin and Ji, Heng. 2017. Cross-lingual Name Tagging and Linking for 282 Languages. Association for Computational Linguistics.
