> Machine translation (fr) of "GradSim: Gradient-Based Language Grouping for Effective Multilingual Training" by Mingyang Wang, Heike Adel, Lukas Lange, Jannik Strötgen, Hinrich Schuetze, https://aclanthology.org/2023.emnlp-main.282/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## GradSim : Groupement de Langues Basé sur le Gradient pour un Entraînement Multilingue Efficace

Mingyang Wang, Heike Adel, Lukas Lange, Jannik Strötgen, Hinrich Schuetze

**Affiliations**  
Mingyang Wang1,2  
Heike Adel3  
Lukas Lange1  
Jannik Strötgen4  
Hinrich Schütze2  
1Bosch Center for Artificial Intelligence, Renningen, Germany  
2LMU Munich, Germany  
3Hochschule der Medien, Stuttgart, Germany  
4Karlsruhe University of Applied Sciences, Germany  


## Résumé

La plupart des langues du monde posent aux modèles de traitement automatique des langues des défis liés au manque de ressources. Avec un entraînement multilingue, les connaissances peuvent être partagées entre les langues. Toutefois, toutes les langues n'ont pas une influence positive les unes sur les autres et la question de savoir comment sélectionner l'ensemble de langues le plus approprié pour l'apprentissage multilingue et éviter les interférences négatives entre les langues dont les caractéristiques ou les distributions de données ne sont pas compatibles est une question de recherche ouverte. Dans cet article, nous proposons GradSim, une méthode de regroupement linguistique basée sur la similarité des gradients. Nos expériences sur trois bancs d'essai multilingues divers montrent qu'elle conduit aux gains de performance les plus importants par rapport aux autres mesures de similarité et qu'elle est mieux corrélée avec la performance des modèles interlingues. En conséquence, nous établissons le nouvel état de l'art sur AfriSenti, un jeu de données de référence pour l'analyse de sentiments sur les langues africaines peu dotées. Dans notre analyse approfondie, nous révélons en outre que, outre les caractéristiques linguistiques, les sujets des jeux de données jouent un rôle important pour le regroupement des langues et que les couches inférieures des modèles transformeurs encodent des caractéristiques spécifiques à la langue tandis que les couches supérieures capturent des informations spécifiques à la tâche.

## 1 Introduction

La plupart des recherches sur le traitement du langage naturel (NLP) se concentrent encore aujourd’hui sur un petit nombre de langues. Étendre les modèles de TAL à d'autres langues pose différents défis, notamment, peu de données (annotées) (Hedderich et al., 2021). L'entraînement multilingue peut aider dans ces cas en partageant les connaissances entre les langues. Cependant, l'ajout de nouvelles langues à l'ensemble d'entraînement multilingue ne conduit pas nécessairement à des gains de performance. En fait, certaines langues pourraient effectivement nuire aux performances sur les tâches en aval dans une langue cible spécifique (Adelani et al., 2022; Snæbjarnarson et al., 2023), par exemple, en raison de leur absence de lien avec la langue cible.

p01-01.png

Figure 1 : Exemple de configuration d'apprentissage par transfert avec des langues africaines : La motivation de ce travail est que ni la famille de langues (indiquée par les couleurs des nœuds) ni la distance typologique (indiquée par la distance des langues dans le graphique) ne sont des prédicteurs cohérents de bonnes performances lors du choix d'une langue source pour le transfert interlingue. Croix rouge : langue source affectant négativement les performances. Coche verte : langue source affectant positivement les performances.

En guise de solution, des travaux antérieurs étudient différentes mesures de similarité entre langues et ne sélectionnent que les langues similaires à la langue cible pour l'ensemble d'entraînement multilingue (i.a. Tan et al., 2019; Lin et al., 2019; Pires et al., 2019; Oncevay et al., 2020; Shaffer, 2021; Snæbjarnarson et al., 2023). Cependant, il reste une question de recherche ouverte de savoir si la similarité entre langues se traduit par des gains de performance des modèles multilingues. Pour l'apprentissage multilingue, d'autres caractéristiques peuvent jouer un rôle, telles que les changements thématiques des données d'apprentissage. Par conséquent, il n'est toujours pas clair comment sélectionner l'ensemble de langues qui conduit à la configuration d'entraînement multilingue la plus efficace.

Dans cet article, nous étudions l'ajustement fin multilingue des modèles de langage avec un ensemble diversifié de langues d'entraînement. En particulier, nous montrons que les similitudes linguistiques ne sont que faiblement corrélées avec les performances de transfert interlinguistiques. La figure 1 illustre un exemple dans lequel ni les informations sur la famille de langues (indiquées par les couleurs des nœuds) ni la similarité des plongements de langues (indiquée par la proximité dans l'espace vectoriel) ne sont utiles pour trouver les langues qui ont un score de transfert interlingue positif avec la langue cible. Ainsi, les informations préalables sur les langues, telles que leurs familles de langues ou leurs caractéristiques typologiques, seules ne suffisent pas pour un entraînement multilingue efficace. Au lieu de cela, les mesures de similarité qui capturent des informations supplémentaires sur les données et la tâche au-delà de la similarité linguistique peuvent atteindre de meilleures performances. Wang et al. (2020), par exemple, montrent que la similarité des gradients à travers les langues mesurée le long de la trajectoire d'optimisation est corrélée avec la proximité des langues et la performance interlingue.

Nous nous inspirons de cette observation. Cependant, au lieu de projeter des gradients conflictuels tout au long du processus d'entraînement, nous proposons de tirer parti de la similarité des gradients pour regrouper les langues avec un algorithme de séparation et évaluation qui optimise le score de similarité global de toutes les langues. Cette approche présente les avantages suivants: (i) Elle peut être appliquée sans aucune connaissance préalable des langues ou des sujets des jeux de données donnés, (ii) elle est bien corrélée avec la performance des tâches en aval du modèle multilingue, (iii) elle trouve les meilleurs groupes de langues d'un point de vue global, c'est-à-dire, au lieu de sélectionner les langues sources indépendamment les unes des autres (ce qui peut créer des groupes de langues mutuellement interférentes), nous formons chaque groupe en fonction d'un critère qui évalue le groupe dans son ensemble.

Dans nos expériences, nous montrons les performances supérieures de notre méthode de regroupement par rapport à diverses approches de référence sur trois jeux de données multilingues avec des tâches différentes et établissons le nouvel état de l'art sur AfriSenti, un jeu de données d'analyse de sentiments dans 12 langues africaines peu dotées.

De plus, nous analysons de manière approfondie nos modèles avec une analyse thématique, une analyse basée sur la corrélation et une étude d'ablation, révélant des informations importantes, par exemple que la distribution des sujets des données d'entraînement affecte fortement l'entraînement multilingue et que les couches inférieures des modèles transformeurs encodent des caractéristiques spécifiques à la langue tandis que les couches supérieures capturent des informations spécifiques à la tâche. Cela confirme les résultats de travaux antérieurs (i.a., Raganato et Tiedemann, 2018; Jawahar et al., 2019; Tenney et al., 2019; Kovaleva et al., 2019) dans une autre perspective (fondée sur la corrélation).

La base de code de GradSim est disponible en ligne.

## 2 Travaux connexes

Entraînement multilingue et multitâche. Un nombre croissant de projets de recherche examine l'entraînement multilingue pour couvrir une variété de langues, y compris les langues peu dotées (Hu et al., 2020; Lange et al., 2020; Hedderich et al., 2021; FitzGerald et al., 2022). Dans le contexte de l'analyse de sentiments pour les langues peu dotées, Wang et al. (2023) utilisent récemment le score de transfert interlingue entre paires de langues pour sélectionner les langues sources pour l'entraînement multilingue. Notre approche diffère de ces travaux en ce que nous étudions les interactions linguistiques dans une perspective d'optimisation globale.

En considérant chaque langue comme une tâche distincte, l'entraînement multilingue peut être traité comme un problème d'apprentissage multitâche (MTL) (Ruder, 2017). Une série de travaux existants utilise des techniques basées sur le gradient pour améliorer l’apprentissage multitâche (Chen et al., 2018; Sener et Koltun, 2018; Yu et al., 2020; Wang et al., 2020). Ils montrent que la similarité cosinus négative entre les gradients conduit à une interférence négative pour l'optimisation du MTL, et que la projection des gradients conflictuels peut améliorer la dynamique d'optimisation. Notre travail suit cette observation perspicace. Cependant, contrairement à leurs travaux, nous proposons de tirer parti des gradients multilingues pour le regroupement des langues afin de s'assurer que les gradients sont alignés dans chaque groupe linguistique.

Mesures de similitude linguistique. Afin de regrouper les langues pour un entraînement multilingue ou un apprentissage par transfert, les travaux connexes ont proposé différentes méthodes pour estimer la similarité entre les langues, par exemple, en s'appuyant sur la taxonomie des familles de langues (Tan et al., 2019; Shaffer, 2021; Chronopoulou et al., 2023; Snæbjarnarson et al., 2023) ou en représentant les langues par des vecteurs riches en informations basés sur leurs caractéristiques typologiques ou conceptuelles (Littell et al., 2017; Lin et al., 2019; Oncevay et al., 2020; Liu et al., 2023).

Une autre ligne de travaux mesure la similarité des langues basée sur les plongements issus de modèles de langage multilingues prétraînés (mPLMs) (Raganato et Tiedemann, 2018 ; Lange et al., 2021b ; Chang et al., 2022 ; Lin et al., 2023). Tan et al. (2019) et Shaffer (2021), par exemple, effectuent un regroupement de langues pour la reconnaissance d'entités nommées et la traduction automatique neuronale multilingues basé sur les plongements. En contraste avec ces études, nous proposons d'utiliser la similarité cosinus des gradients entre les langues comme mesure de similarité pour le regroupement de langues. Cette mesure de similarité basée sur le modèle reflète la manière dont chaque langue interagit dans le processus d'optimisation, sans avoir besoin de connaissances préalables sur les langues.

## 3 Méthode

Dans cette section, nous décrivons notre approche de regroupement de langues proposée et l'entraînement multilingue général dans lequel nous appliquons ses résultats. Notez que l'estimation de similarité basée sur le gradient est purement basée sur le modèle, elle peut donc être appliquée à d'autres configurations, par exemple, des problèmes multi-domaines ou multi-tâches, également.

## 3.1 Étape I : Similitudes de gradients

En raison de la grande disparité entre les langues, l'optimisation multilingue souffre souvent du problème des gradients conflictuels (Wang et al., 2020; Xu and Murray, 2022), c'est-à-dire que les gradients de différentes langues pointent dans des directions différentes. Les travaux antérieurs montrent que la similarité des gradients est corrélée avec la performance du modèle (Chen et al., 2018; Sener and Koltun, 2018; Wang et al., 2020; Yu et al., 2020). Inspirés par cette observation, nous proposons d'utiliser la similarité de gradient pour regrouper les langues.

Étant donné un ensemble de langues L = {l<sub>1</sub>, l<sub>2</sub>,..., l<sub>N</sub> }, nous étudions les similitudes de gradients entre les langues en entraînant un modèle multilingue conjointement sur toutes les langues et en mesurant les gradients linguistiques G = {g<sub>1</sub>, g<sub>2</sub>,..., g<sub>N</sub> } le long du processus d'optimisation. Pour réduire les coûts de calcul, nous moyennons d'abord les gradients de langues au niveau de l'époque et calculons la similarité cosinus des gradients par époque entre les langues. Ensuite, nous faisons la moyenne de la similarité des gradients sur toutes les époques. Enfin, nous obtenons une matrice de similarité par gradient S ∈ ℝ<sup>N×N</sup> à travers N langues, avec s<sub>i,j</sub> = cos(g<sub>i</sub>, g<sub>j</sub>) = g<sub>i</sub>·g<sub>j</sub> / (|g<sub>i</sub>||g<sub>j</sub>|).

Comme il est très coûteux de calculer la similarité des gradients en fonction des gradients par rapport à tous les paramètres, nous choisissons de n'utiliser que les gradients en fonction de la couche de classification du modèle. Une analyse des gradients de différentes couches et des études d'ablations peuvent être trouvées dans les sections 5.2 et 5.3.

## 3.2 Étape II : Groupement linguistique

Basé sur la matrice de similarité par paires S de l'Étape I, nous déterminons ensuite le meilleur regroupement en un nombre prédéfini de K groupes.

En particulier, notre objectif est de trouver les K groupes de langues qui (i) couvrent toutes les langues de l'ensemble de langues donné L, et (ii) maximisent le score de similitude global de toutes les langues, ce qui est une réduction du problème de couverture par ensembles. Nous le résolvons en utilisant l'algorithme de type séparation et évaluation comme dans Standley et al. (2020) et Fifty et al. (2021). L'algorithme évalue différentes combinaisons de K groupes linguistiques sous la contrainte que chaque langue est incluse dans au moins un, mais potentiellement plusieurs groupes. Nous sélectionnons enfin le regroupement linguistique qui mène au score de similitude global le plus élevé.

Étant donné Γ = {γ<sub>1</sub>, . . . , γ<sub>K</sub>} comme un résultat de regroupement potentiel, nous définissons le score de similarité globale pour Γ comme ∑<sup>N</sup><sub>i=1</sub> Sim(l<sub>i</sub>|Γ) où Sim(l<sub>i</sub>|Γ) est le score de similarité collective de la langue l<sub>i</sub> dans son groupe de langues γ<sub>j</sub> ∈ Γ. Le score de similarité collective de l<sub>i</sub> ∈ γ<sub>j</sub> est défini comme la moyenne de toutes les similarités par paires entre l<sub>i</sub> et les autres langues dans γ<sub>j</sub>.

## 3.3 Étape III : Entraînement et inférence

Étant donné les groupes de langues Γ de l'Étape II, nous entraînons un modèle multilingue par groupe γ<sub>j</sub> ∈ Γ, en utilisant les données d'entraînement des langues respectives. Pour l'inférence, nous sélectionnons le modèle multilingue approprié pour chaque langue cible et l'appliquons aux données de test. Si une langue cible l<sub>i</sub> apparaît dans plus d'un groupe, nous sélectionnons le groupe avec le score de similarité collective le plus élevé de l<sub>i</sub> pour l'inférence.

## 4 Expériences

Dans cette section, nous décrivons nos paramètres expérimentaux ainsi que nos résultats pour trois tâches.

## 4.1 Tâches et ensembles de données

Nous expérimentons avec les trois jeux de données suivants couvrant différentes langues ainsi que des tâches de classification de textes et d'étiquetage de séquences. (Les statistiques sur les ensembles de données sont présentées dans les tableaux 8 et 9 de l'annexe A.)

AfriSenti (Muhammad et al., 2023a,b) : Ce jeu de données de la tâche partagée offre un banc d'essai exigeant pour l'analyse de sentiments : Les langues (12 langues africaines) et le genre de texte (Twitter) posent des défis aux modèles de TAL. Pour étudier les résultats de l'entraînement multilingue, nous nous concentrons sur la sous-tâche multilingue de la tâche partagée (sous-tâche B) et rapportons les scores F1 macro-pondérés suivant Muhammad et al (2023b).

WikiAnn (Pan et al., 2017) : Cet ensemble de données offre des étiquettes extraites automatiquement pour la reconnaissance d'entités nommées (NER). Suivant Shaffer (2021), nous sélectionnons 15 langues pour nos expériences et utilisons la F1 micro-moyenne comme métrique d’évaluation.

p04-01.png

Figure 2 : Aperçu de notre méthode proposée GradSim pour le regroupement des langues. (Étape I) Nous entraînons toutes les langues dans un modèle multilingue pour mesurer les similarités de gradient entre les langues. (Étape II) Nous déterminons les K meilleurs groupes de langues en fonction de la mesure de similarité de la première étape. (Étape III) Nous entraînons un modèle de langage sur chaque groupe de langues et le déployons pour l'inférence.

Corpus arboré Universal Dependency (UD) v1.2 (Nivre et al., 2016) : Nous expérimentons l'étiquetage en catégories grammaticales (POS) en utilisant les 17 étiquettes POS universelles. Suite à des travaux antérieurs (Yasunaga et al., 2018; Lange et al., 2021a), nous utilisons 27 langues de l’ensemble de données avec 21 langues à ressources élevées et 6 langues à faibles ressources et rapportons l’exactitude pour l’évaluation.

## 4.2 Détails de l'entraînement

Pour nos expériences sur AfriSenti, nous utilisons le transformeur AfroXLM-R large préentraîné (Alabi et al., 2022), un modèle XLM-R adapté aux langues africaines, comme modèle de base. Pour mesurer les gradients linguistiques à l'Étape I, nous utilisons 25 % des données d'entraînement dans AfriSenti et fixons la taille de lot à 8 pour une efficacité de calcul. Pour l'entraînement et l'inférence multilingues (Étape III), nous utilisons toutes les données d'entraînement et une taille de lot de 32. Dans les deux étapes, nous ajustons finement le modèle avec un taux d'apprentissage de 1e-5 et fixons la longueur maximale de séquence à 128. Nous avons fixé le nombre de groupes linguistiques à K = 4, ce qui équivaut au nombre de familles linguistiques dans l’ensemble de données. Nous fournissons en outre une comparaison des différents K dans la section 5.3.

Pour la tâche NER, nous suivons la configuration d'entraînement utilisée dans Shaffer (2021) pour une comparaison équitable. Plus précisément, nous utilisons XLM-R comme modèle de base et l'affinons pendant 3 époques. Nous fixons la taille de lot à 20 avec un taux d'apprentissage de 2e-5 et une longueur de séquence maximale de 300. Suivant Shaffer (2021), nous avons fixé le nombre de groupes linguistiques à K = 4.

Pour la tâche d'étiquetage POS, nous utilisons également le modèle XLM-R et définissons le nombre d'époques d'entraînement à 20. Nous utilisons une taille de lot de 8, un taux d'apprentissage de 2e-5 et une longueur de séquence maximale de 128. Ici, nous spécifions K = 6 pour le regroupement linguistique, car 6 familles linguistiques sont couvertes par les 27 langues que nous étudions.

Sur les trois ensembles de données, nous utilisons l’optimiseur AdamW (Loshchilov et Hutter, 2017). L'entraînement a été effectué sur des GPU Nvidia A100. Tous les résultats rapportés sont moyennés sur 5 graines aléatoires.

## 4.3 Systèmes de référence

Outre un modèle monolingue (entraîné uniquement sur la langue cible) et un modèle purement multilingue (entraîné sur toutes les langues disponibles), nous considérons les systèmes de référence suivants pour le regroupement linguistique qui ont été présentés par des travaux antérieurs :

Famille de langue. Nous regroupons les langues en fonction de leurs informations sur la famille de langues et nous entraînons un modèle multilingue par famille de langues. Le regroupement basé sur la famille linguistique est également étudié par, entre autres, Tan et al. (2019); Shaffer (2021); Chronopoulou et al. (2023); Snæbjarnarson et al. (2023).

La similitude typologique. Les langues peuvent être représentées par des caractéristiques typologiques, par exemple, les caractéristiques de syntaxe, de phonologie ou d'inventaire. En utilisant l'outil lang2vec et la base de connaissances URIEL (Littell et al., 2017), nous récupérons les vecteurs de langues et utilisons les distances par paires entre eux comme mesure de similarité de notre algorithme. Ceci est similaire à Lin et al. (2019) et Oncevay et al. (2020).

Distance de plongement. Les modèles de langage multilingues prétraînés (mPLMs) encodent également des informations spécifiques à la langue (Raganato et Tiedemann, 2018 ; Chang et al., 2022). Tan et al. (2019) et Shaffer (2021) utilisent des plongements de langue basés sur les mPLMs pour déterminer les similarités entre langues en vue de les regrouper. En suivant cette idée, nous calculons les plongements de phrase à l'aide de l'encodeur prétraîné de notre modèle de base et faisons la moyenne des plongements de phrase de la même langue. Ensuite, nous utilisons la distance de plongement entre les langues comme mesure de similarité à l'étape I (désignée par Distance de plongement (PLM)). En alternative, nous considérons également les plongements issus du modèle de langage ajusté sur la tâche (désignés par Distance de plongement (FT)).

p05-01.png

Tableau 1 : Résultats sur AfriSenti, un jeu de données de référence pour l'analyse de sentiments sur les langues africaines peu dotées. Le texte en gras indique les meilleurs résultats, le soulignement met en évidence les deuxièmes meilleurs résultats par langue et en moyenne. * indique les configurations avec des améliorations statistiquement significatives (valeur p < 0,05) en utilisant GradSim par rapport à Embedding dis. (FT), le système globalement deuxième meilleur.

p05-02.png

Tableau 2: Résultats sur AfriSenti en comparaison avec l'état de l'art (Wang et al., 2023).Nous appliquons le pré-entraînement adaptatif aux tâches (TAPT) et les méthodes d'ensemble au-dessus de GradSim pour une comparaison équitable avec l'état de l'art.

Borne supérieure oracle. En tant que limite supérieure, nous regroupons les langues en fonction de la performance de transfert interlingue a posteriori. La performance de transfert interlingue est souvent utilisée pour la sélection de la langue source comme dans Adelani et al. (2022) et Wang et al. (2023). Nous considérons cela comme une borne supérieure oracle car il s'agit d'une indication directe de la façon dont les connaissances apprises dans une langue affectent les performances dans une autre langue. Notez que cette approche est coûteuse en calcul car elle nécessite N ×N expériences de transfert pour N langues, tandis que notre approche basée sur le gradient n'a besoin que d'une seule exécution d'entraînement pour collecter les informations de gradient.

## 4.4 Résultats

Classification de textes. Le tableau 1 présente nos résultats expérimentaux sur l’ensemble de données AfriSenti (par langue et en moyenne). Alors que pour quelques langues, un regroupement basé sur nos approches de référence fonctionne le mieux (par exemple, la distance de plongement pour am et pcm, ou la similarité typologique pour sw), GradSim fonctionne le mieux ou en deuxième position pour la plupart des langues et, par conséquent, le mieux en moyenne. Son résultat moyen se rapproche beaucoup de la borne supérieure oracle, qui, contrairement à notre approche, nécessite une connaissance préalable de la performance du transfert interlingue.

Nous comparons également GradSim avec la méthode de pointe sur AfriSenti (Wang et al., 2023), qui utilise AfroXLM-R avec pré-entraînement adaptatif aux tâches (TAPT) (Gururangan et al., 2020) et effectue un apprentissage par transfert après avoir sélectionné les meilleures langues sources en fonction de leur score de transfert interlinguistique. Pour une comparaison directe, nous appliquons également TAPT et utilisons GradSim pour regrouper les langues pour un entraînement multilingue. Comme le montre le tableau 2, GradSim établit le nouvel état de l'art sur AfriSenti. Il est supérieur à l'approche précédente de Wang et al. (2023) qui ne considère que les scores de transfert par paires, négligeant les interactions possibles des différentes langues sources. Au lieu de cela, GradSim maximise les similarités globales des gradients d'un point de vue global.

Étiquetage de séquences. Le tableau 3 présente nos résultats pour la reconnaissance d'entités nommées multilingues. Nous rapportons les résultats de pointe de Shaffer (2021) comme résultats de référence. Notre approche GradSim surpasse l'état de l'art précédent sur la plupart des langues bien dotées et toutes les langues peu dotées, conduisant ainsi aux meilleurs résultats globaux.

Nos résultats pour l'étiquetage POS sont présentés dans le Tableau 4. GradSim surpasse l'entraînement multilingue et monolingue sans regroupement de langues ainsi que le regroupement de langues basé sur d'autres métriques. Il obtient les meilleurs résultats en moyenne sur les langues à faibles ressources ainsi qu'en moyenne sur toutes les langues.

Compte tenu des résultats sur les tâches d'étiquetage de séquences, nous trouvons que les langues peu dotées bénéficient davantage du regroupement linguistique. Pour les langues riches en ressources, les sources d'apprentissage supplémentaires d'autres langues ont un impact moins important lorsque suffisamment de données d'apprentissage dans la langue sont disponibles. Il met en évidence la valeur de l'apprentissage multilingue avec des langues bien adaptées pour améliorer la performance des langues à faibles ressources, fournissant une stratégie clé pour faire avancer la recherche future sur le TALN à faibles ressources.

p06-01.png

Tableau 3 : Résultats sur WikiAnn, un banc d'essai de NER, en micro F1. Les nombres des quatre méthodes de référence / état de l'art précédent sont tirés de Shaffer (2021) et micro-moyennés sur les différentes classes. * indique les configurations avec des améliorations statistiquement significatives en utilisant GradSim par rapport à Embed. (prior), le deuxième meilleur système. D'autres résultats de référence sont donnés dans le Tableau 10 de l'Appendice B pour des raisons de place.

Tests de signification. Nous effectuons des tests de signification basés sur la permutation suivant Dror et al. (2018) avec un niveau de signification de 0,05 entre GradSim et le deuxième meilleur système respectif sur les trois ensembles de données. Dans les tableaux 1, 3 et 4, les configurations avec des améliorations statistiquement significatives lors de l'utilisation de GradSim sont marquées d'un *. Les résultats montrent que GradSim est significativement meilleur que le deuxième meilleur système dans 32 des 37 configurations monolingues où GradSim surpasse le deuxième meilleur système sur trois jeux de données. De plus, ses performances moyennes dans toutes les langues sont nettement meilleures que celles des autres systèmes sur les trois ensembles de données.

## 5 Analyse

Pour analyser le comportement du modèle, nous effectuons les analyses suivantes sur l'ensemble de données AfriSenti: une analyse qualitative des données afin de mieux comprendre les différences provenant des particularités des données (Section 5.1), une analyse de corrélation pour expliquer pourquoi certaines méthodes de regroupement fonctionnent mieux que d'autres (Section 5.2), et une étude d'ablation pour étudier l'impact de nos choix de conception (Section 5.3).

p06-02.png

Tableau 4 : Résultats sur le jeu de données d'étiquetage POS UD en termes d'exactitude. * indique les configurations avec des améliorations statistiquement significatives en utilisant GradSim par rapport à Embed. (FT), le deuxième meilleur système. D'autres résultats de référence sont fournis dans le Tableau 11 de l'Appendice B.

## 5.1 Analyse thématique

Bien que l'analyse des données soit précieuse pour les progrès de la recherche, elle est difficile pour les langues étrangères. Par conséquent, nous choisissons une approche semi-automatique impliquant la traduction automatique et l'inspection manuelle pour mieux comprendre les données d'entrée de nos modèles : Pour chaque langue, nous extrayons d'abord les 50 mots clés les plus pertinents via une méthode de fréquence de terme-fréquence inverse de document (TF-IDF). Ensuite, nous utilisons l'API pygoogletranslate pour traduire les mots clés en anglais et supprimer les mots en double et les mots vides. Le tableau 6 fournit, à titre d'exemple, des résultats pour trois langues du jeu de données AfriSenti. L'ensemble complet de mots clés pour toutes les langues est fourni en annexe D (voir tableau 15).

p07-01.png

Tableau 5: Résultats de notre analyse de corrélation sur l'ensemble de données AfriSenti.

p07-02.png

Tableau 6 : Exemples de mots-clés issus des tweets AfriSenti de différentes langues (réduits à un sous-ensemble pour des raisons de place, l'ensemble complet est fourni en Annexe D (Tableau 15)).

Alors que les mots-clés extraits pour le swahili (sw) et l’amharique (am) sont principalement centrés sur des sujets politiques et administratifs, par exemple, national, ministre, éducation, gouvernement, etc., les mots-clés pour Xitsonge (ts) sont plus liés aux aspects de la vie quotidienne. La performance du modèle multilingue révèle que le swahili et l'amharique peuvent effectivement être entraînés ensemble, tandis que le swahili et le xitsonga se nuisent plutôt l'un à l'autre, même si le swahili et le xitsonga appartiennent à la même famille de langues et que le swahili et l'amharique n'en font pas partie. En examinant les résultats du regroupement linguistique, GradSim regroupe effectivement sw et am (voir le tableau 12 de l'annexe D), ce qui lui permet de saisir leur similitude thématique, alors qu'un regroupement basé sur la famille linguistique regrouperait sw et ts dans le même groupe.

## 5.2 Analyse de corrélation

Le tableau 5 présente les résultats de notre analyse de corrélation que nous effectuons sur l’ensemble de données AfriSenti. En particulier, nous calculons le coefficient de corrélation de Pearson entre les différentes méthodes de regroupement (mesures de similarité) que nous étudions et différentes caractéristiques, telles que les caractéristiques spécifiques au modèle (mesurées par le score de transfert interlingue), les caractéristiques spécifiques à la langue (mesurées par la similarité typologique) et les caractéristiques spécifiques au sujet (mesurées par la distance de plongement des mots-clés).

À partir des résultats, nous pouvons tirer un certain nombre de conclusions intéressantes, à savoir:

(i) Le score de transfert n'est pas corrélé avec l'information sur la famille de langues et n'est que faiblement corrélé avec les mesures de similitude basées sur les plongements souvent utilisées dans des travaux connexes. Pour la similarité de gradient, nous observons des valeurs de corrélation considérablement plus élevées, ce qui appuie notre proposition d'utiliser cette mesure de similarité pour le regroupement linguistique.

(ii) Il existe une corrélation relativement faible entre le score de transfert interlingue et la similarité typologique, tandis que la famille de langues et les mesures de similarité basées sur les embeddings montrent une forte corrélation avec la similarité typologique des langues. Cela indique que ces mesures de similarité capturent bien les informations linguistiques fondées sur la linguistique, ce qui, cependant, ne se traduit pas par une meilleure performance de transfert. Similaire à la mesure oracle (score de transfert), la similarité de gradient basée sur les paramètres du classifieur n'est que faiblement corrélée avec la similarité typologique des langues.

(iii) Sur la base des mots-clés extraits pour notre analyse dans la Section 5.1, nous récupérons les plongements de mots-clés à partir de l'encodeur du modèle prétraîné et nous les moyennons pour chaque langue. Nous comparons ensuite les similarités des plongements de langues basés sur les mots-clés avec nos différentes mesures de similarité en utilisant la corrélation de Pearson. Nous constatons qu'ils sont seulement faiblement corrélés avec les informations sur la famille de langues et même faiblement négativement corrélés avec les distances de plongement. Cependant, la corrélation avec le score de transfert interlingue et notre similarité de gradient proposée est plus grande, indiquant que la similarité de gradient peut effectivement capter les informations thématiques des données.

(iv) Bien que les couches supérieures soient plus fortement corrélées avec la performance de la tâche, les couches inférieures présentent une corrélation plus élevée avec la distance typologique. Cela indique que les couches inférieures encodent plutôt des informations générales spécifiques à la langue, tandis que les couches supérieures capturent des informations liées à la tâche.

## 5.3 Étude d'ablation

Gradients de différentes couches. Le tableau 7 montre une étude d'ablation de notre modèle. Le principal choix de conception de notre approche est la position dans le modèle où prendre les gradients. Dans notre analyse, nous comparons les performances du modèle lors de l'utilisation de gradients de différentes couches. Nous observons une tendance claire selon laquelle les couches supérieures sont mieux adaptées que les couches inférieures. En particulier, la prise des gradients directement à partir des couches de classification conduit aux meilleurs résultats.

p08-01.png

Figure 3 : Étude d'ablation du nombre de groupes sur AfriSenti : F1 moyenne en fonction du nombre de groupes.

Nombre de groupes linguistiques. Pour nos expériences, nous choisissons le nombre de groupes de langues K égal au nombre de familles de langues couvertes dans les jeux de données. Cependant, K est un hyperparamètre de notre méthode. Par conséquent, nous étudions la performance pour K ∈ {1. . . 8} dans la Figure 3. Choisir K = 2 peut déjà améliorer les performances par rapport à un entraînement purement multilingue (K = 1). Jusqu'à K = 4, les performances s'améliorent encore, puis convergent pour des K plus grands.

p08-02.png

Tableau 7: Étude d'ablation des gradients de différentes couches sur l'ensemble de données AfriSenti.

## 6 Discussion

Dans la présente section, nous résumons nos principales constatations.

La similitude linguistique ne suffit pas à déterminer la pertinence du transfert. Lors du partage des connaissances entre les langues, les informations sur la similarité linguistique (par exemple, si les langues proviennent de la même famille de langues ou comment les langues sont typologiquement similaires les unes aux autres) ne sont pas suffisantes pour une performance optimale. Cette observation est en ligne avec les résultats de Tan et al. (2019), Shaffer (2021) et Malkin et al. (2022) selon lesquels les langues d'une même famille peuvent encore présenter des caractéristiques linguistiques distinctes et, par conséquent, le regroupement basé sur la famille de langues ne peut améliorer les performances du modèle que dans une certaine mesure. En outre, nous constatons qu'il existe d'autres aspects qui affecteront la performance du modèle multilingue et qui, par conséquent, doivent être pris en compte, tels que la distribution thématique des données.

La méthode basée sur le gradient ne nécessite aucune connaissance préalable. Notre approche proposée basée sur le gradient pour regrouper les langues est une approche purement basée sur le modèle, elle ne nécessite donc aucune connaissance préalable sur la langue, la tâche ou les données. En conséquence, il peut être appliqué avec succès, même lorsque la distribution des données (par exemple, la distribution thématique) est inconnue (par exemple, parce que nous avons affaire à des langues étrangères). Bien que notre travail actuel ne présente que des résultats pour le regroupement de langues pour les modèles multilingues, la méthode elle-même est plus générale et peut être appliquée à d'autres configurations, telles que l'apprentissage multi-tâches ou les configurations multi-domaines.

Les couches inférieures capturent la langue, les couches supérieures les informations de tâche. En complément des travaux précédents sur l'analyse des modèles de langage préentraînés basés sur les transformeurs (Raganato and Tiedemann, 2018; Jawahar et al., 2019; Tenney et al., 2019), notre analyse de corrélation montre que la similarité des gradients entre les langues des couches inférieures est plus corrélée aux distances spécifiques à la langue, c'est-à-dire que les couches basses semblent encoder des informations spécifiques à la langue, tandis que la similarité des gradients des couches supérieures est plus corrélée aux performances spécifiques à la tâche, c'est-à-dire que les couches supérieures tendent à capturer des informations spécifiques à la tâche.

## 7 Conclusion

Dans cet article, nous avons abordé le problème difficile de regrouper des langues pour un entraînement multilingue efficace. Nous avons proposé une approche de regroupement basée sur le gradient et montré dans nos expériences qu'elle est mieux corrélée à la performance de transfert interlingue que le regroupement basé sur la famille de langues ou sur les embeddings de langues. Dans notre analyse, nous avons identifié les différences de distribution thématique comme un défi potentiel qui peut être traité efficacement par notre approche. De plus, notre analyse de corrélation a confirmé les résultats de travaux antérieurs selon lesquels les couches inférieures des modèles prétraînés basés sur les transformeurs semblent encoder des caractéristiques spécifiques à la langue, tandis que les couches supérieures capturent des informations spécifiques à la tâche. Notre méthode montre des performances supérieures par rapport à une variété de méthodes de référence pour le regroupement des langues sur trois jeux de données diversifiés et, en particulier, établit le nouvel état de l'art sur un jeu de données de banc d'essai d'analyse de sentiments multilingue composé de langues africaines à faibles ressources.

## Limites

Une limite de notre travail est la portée de l'évaluation. Bien que nous ayons réalisé des expériences sur trois tâches diverses de classification de textes et d'étiquetage de séquences, GradSim est généralement applicable à un large éventail de tâches et pourrait donc être évalué sur des tâches encore plus nombreuses.

En outre, nos expériences se concentrent actuellement sur des contextes et des jeux de données multilingues. Les expériences pour des configurations multi-domaines et multi-tâches sont en dehors du cadre de ce travail, cependant, une direction intéressante pour les travaux futurs.

Enfin, par rapport au grand nombre de langues dans le monde, l'ensemble des langues dans notre travail est encore limité et, par conséquent, nos résultats pourraient ne pas être représentatifs de toutes les langues du monde.

Cependant, nous avons choisi les ensembles de données pour nos expériences dans le but de couvrir une grande variété de langues, y compris les langues africaines qui sont généralement sous-explorées dans la recherche sur le TALN.

## Déclaration éthique

Notre travail se concentre sur les contextes multilingues et peu dotés. Par exemple, nous étudions nos modèles sur les langues africaines qui sont généralement sous-représentées et sous-explorées dans la recherche sur le TALN. Les inclure dans la recherche en TAL est important d'un point de vue éthique.

## Notes

1 Notez que notre méthode proposée est générique et pourrait également être appliquée pour le pré-entraînement multilingue.

2 https://github.com/boschresearch/gradsim

3 Alternativement, le solveur de programmation en nombres entiers binaires (BIP) pourrait être utilisé comme dans Zamir et al. (2018).

4 Toutes les expériences se sont déroulées sur un cluster GPU neutre en carbone.

5 https://github.com/Saravananslb/py-googletranslation

6 Sauf pour WikiAnn, où nous avons défini K sur le même nombre que les travaux précédents (Shaffer, 2021) pour une comparaison équitable.

## Références

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Tyler Chang, Zhuowen Tu, and Benjamin Bergen. 2022. The geometry of multilingual language model representations. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 119–136, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Zhao Chen, Vijay Badrinarayanan, Chen-Yu Lee, and Andrew Rabinovich. 2018. Gradnorm: Gradient normalization for adaptive loss balancing in deep multitask networks. In International conference on machine learning, pages 794–803. PMLR.

Alexandra Chronopoulou, Dario Stojanovski, and Alexander Fraser. 2023. Language-family adapters for low-resource multilingual neural machine translation. In Proceedings of the The Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023), pages 59–72, Dubrovnik, Croatia. Association for Computational Linguistics.

Rotem Dror, Gili Baumer, Segev Shlomov, and Roi Reichart. 2018. The hitchhiker's guide to testing statistical significance in natural language processing. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1383–1392, Melbourne, Australia. Association for Computational Linguistics.

Chris Fifty, Ehsan Amid, Zhe Zhao, Tianhe Yu, Rohan Anil, and Chelsea Finn. 2021. Efficiently identifying task groupings for multi-task learning. Advances in Neural Information Processing Systems, 34:27503–27516.

Jack FitzGerald, Christopher Hench, Charith Peris, Scott Mackie, Kay Rottmann, Ana Sanchez, Aaron Nash, Liam Urbach, Vishesh Kakarala, Richa Singh, Swetha Ranganath, Laurie Crist, Misha Britan, Wouter Leeuwis, Gokhan Tur, and Prem Natarajan. 2022. Massive: A 1m-example multilingual natural language understanding dataset with 51 typologically-diverse languages.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545–2568, Online. Association for Computational Linguistics.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. Xtreme: A massively multilingual multi-task benchmark for evaluating cross-lingual generalization.

Ganesh Jawahar, Benoît Sagot, and Djamé Seddah. 2019. What does BERT learn about the structure of language? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3651–3657, Florence, Italy. Association for Computational Linguistics.

Olga Kovaleva, Alexey Romanov, Anna Rogers, and Anna Rumshisky. 2019. Revealing the dark secrets of BERT. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 4365–4374, Hong Kong, China. Association for Computational Linguistics.

Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021a. FAME: Feature-based adversarial meta-embeddings for robust input representations. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 8382–8395, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Lukas Lange, Anastasiia Iurshina, Heike Adel, and Jannik Strötgen. 2020. Adversarial alignment of multilingual models for extracting temporal expressions from text. In Proceedings of the 5th Workshop on Representation Learning for NLP, pages 103–109, Online. Association for Computational Linguistics.

Lukas Lange, Jannik Strötgen, Heike Adel, and Dietrich Klakow. 2021b. To share or not to share: Predicting sets of sources for model transfer learning. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 8744–8753, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Peiqin Lin, Chengzhi Hu, Zheyu Zhang, André F. T. Martins, and Hinrich Schütze. 2023. mplm-sim: Unveiling better cross-lingual similarity and transfer in multilingual pretrained language models.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, Antonios Anastasopoulos, Patrick Littell, and Graham Neubig. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3125–3135, Florence, Italy. Association for Computational Linguistics.

Patrick Littell, David R. Mortensen, Ke Lin, Katherine Kairis, Carlisle Turner, and Lori Levin. 2017. URIEL and lang2vec: Representing languages as typological, geographical, and phylogenetic vectors. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 8–14, Valencia, Spain. Association for Computational Linguistics.

Yihong Liu, Haotian Ye, Leonie Weissweiler, Philipp Wicke, Renhao Pei, Robert Zangenfeind, and Hinrich Schütze. 2023. A crosslingual investigation of conceptualization in 1335 languages.

Ilya Loshchilov and Frank Hutter. 2017. Decoupled weight decay regularization. arXiv preprint arXiv:1711.05101.

Dan Malkin, Tomasz Limisiewicz, and Gabriel Stanovsky. 2022. A balanced data approach for evaluating cross-lingual transfer: Mapping the linguistic blood bank. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4903–4915, Seattle, United States. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis Davis, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023a. AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023b. SemEval-2023 Task 12: Sentiment Analysis for African Languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023). Association for Computational Linguistics.

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Yoav Goldberg, Jan Hajič, Christopher D. Manning, Ryan McDonald, Slav Petrov, Sampo Pyysalo, Natalia Silveira, Reut Tsarfaty, and Daniel Zeman. 2016. Universal Dependencies v1: A multilingual treebank collection. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1659–1666, Portorož, Slovenia. European Language Resources Association (ELRA).

Arturo Oncevay, Barry Haddow, and Alexandra Birch. 2020. Bridging linguistic typology and multilingual machine translation with multi-view language representations. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2391–2406, Online. Association for Computational Linguistics.

Xiaoman Pan, Boliang Zhang, Jonathan May, Joel Nothman, Kevin Knight, and Heng Ji. 2017. Cross-lingual name tagging and linking for 282 languages. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1946–1958, Vancouver, Canada. Association for Computational Linguistics.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Alessandro Raganato and Jörg Tiedemann. 2018. An analysis of encoder representations in transformer-based machine translation. In Proceedings of the 2018 EMNLP Workshop BlackboxNLP: Analyzing and Interpreting Neural Networks for NLP, pages 287–297, Brussels, Belgium. Association for Computational Linguistics.

Sebastian Ruder. 2017. An overview of multi-task learning in deep neural networks. arXiv preprint arXiv:1706.05098.

Ozan Sener and Vladlen Koltun. 2018. Multi-task learning as multi-objective optimization. Advances in neural information processing systems, 31.

Kyle Shaffer. 2021. Language clustering for multilingual named entity recognition. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 40–45, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Vésteinn Snæbjarnarson, Annika Simonsen, Goran Glavaš, and Ivan Vulić. 2023. Transfer to a low-resource language via close relatives: The case study on Faroese. In Proceedings of the 24th Nordic Conference on Computational Linguistics (NoDaLiDa), pages 728–737, Tórshavn, Faroe Islands. University of Tartu Library.

Trevor Standley, Amir Zamir, Dawn Chen, Leonidas Guibas, Jitendra Malik, and Silvio Savarese. 2020. Which tasks should be learned together in multi-task learning? In International Conference on Machine Learning, pages 9120–9132. PMLR.

Xu Tan, Jiale Chen, Di He, Yingce Xia, Tao Qin, and Tie-Yan Liu. 2019. Multilingual neural machine translation with language clustering. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 963–973, Hong Kong, China. Association for Computational Linguistics.

Ian Tenney, Dipanjan Das, and Ellie Pavlick. 2019. BERT rediscovers the classical NLP pipeline. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4593–4601, Florence, Italy. Association for Computational Linguistics.

Mingyang Wang, Heike Adel, Lukas Lange, Jannik Strötgen, and Hinrich Schütze. 2023. Nlnde at semeval-2023 task 12: Adaptive pretraining and source language selection for low-resource multilingual sentiment analysis. arXiv preprint arXiv:2305.00090.

Zirui Wang, Yulia Tsvetkov, Orhan Firat, and Yuan Cao. 2020. Gradient vaccine: Investigating and improving multi-task optimization in massively multilingual models. arXiv preprint arXiv:2010.05874.

Haoran Xu and Kenton Murray. 2022. Por qué não utiliser alla språk? mixed training with gradient optimization in few-shot cross-lingual transfer. In Findings of the Association for Computational Linguistics: NAACL 2022, pages 2043–2059, Seattle, United States. Association for Computational Linguistics.

Michihiro Yasunaga, Jungo Kasai, and Dragomir Radev. 2018. Robust multilingual part-of-speech tagging via adversarial training. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 976–986, New Orleans, Louisiana. Association for Computational Linguistics.

Tianhe Yu, Saurabh Kumar, Abhishek Gupta, Sergey Levine, Karol Hausman, and Chelsea Finn. 2020. Gradient surgery for multi-task learning. Advances in Neural Information Processing Systems, 33:5824–5836.

Amir R Zamir, Alexander Sax, William Shen, Leonidas J Guibas, Jitendra Malik, and Silvio Savarese. 2018. Taskonomy: Disentangling task transfer learning. In Proceedings of the IEEE conference on computer vision and pattern recognition, pages 3712–3722.

## A Informations sur le jeu de données

Le tableau 8 fournit les statistiques d'AfriSenti, le jeu de données de référence que nous avons choisi pour nos expériences de classification de textes. Le tableau 9 fournit des informations linguistiques pour les ensembles de données WikiAnn et Universal Dependencies. Nous avons sélectionné 15 langues de WikiAnn pour le NER à la suite de travaux antérieurs (Shaffer, 2021) et 27 langues pour l'étiquetage POS à la suite de Yasunaga et al. (2018) ; Lange et al. (2021a).

p13-01.png

Tableau 8 : Informations linguistiques et statistiques des jeux de données d'AfriSenti. 12 langues africaines de 4 familles de langues sont incluses dans notre étude.

## B Résultats expérimentaux de référence supplémentaires

Nous fournissons ici les résultats expérimentaux sur les jeux de données WikiAnn et UD d'étiquetage POS avec des méthodes de regroupement basées sur le score de transfert interlingue, la similarité typologique des langues et la distance des plongements de langues.

En comparant GradSim à d'autres méthodes de référence dans les tableaux 10 et 11, nous pouvons tirer des conclusions similaires à celles de la section 4.4: Premièrement, GradSim obtient les meilleures performances moyennes et se comporte particulièrement bien dans les langues à faibles ressources, révélant l'importance de l'apprentissage multilingue avec des ensembles appropriés de langues sources pour les langues à faibles ressources. De plus, GradSim se rapproche beaucoup de la limite supérieure oraculaire sans aucune connaissance préalable sur la performance du transfert interlingue.

## C Résultats de regroupement des langues

Dans cette section, nous fournissons plus de détails dans les tableaux 12, 13 et 14 de nos résultats de regroupement linguistique avec les meilleurs groupes linguistiques basés sur différentes mesures de similitude sur les trois ensembles de données.

p13-02.png

p13-03.png

Tableau 9 : Informations linguistiques des jeux de données WikiAnn et Universal Dependencies pour les tâches d'étiquetage NER et POS, respectivement.

## D Résultats de l'extraction des mots clés

Dans le tableau 15, nous donnons l’ensemble complet des mots-clés extraits de l’ensemble de données AfriSenti de 12 langues africaines.

p14-01.png

Tableau 10 : Résultats expérimentaux supplémentaires sur le jeu de données WikiAnn. Nous comparons les performances de regroupement basées sur différentes mesures de similarité linguistique. Nous avons les mêmes résultats de regroupement linguistique pour la distance de plongement (PLM) et la distance de plongement (FT) (voir Tableau 13) et les fusionnons en une seule colonne.

p14-02.png

Tableau 11 : Résultats expérimentaux supplémentaires sur le jeu de données d'étiquetage POS UD.

p15-01.png

Tableau 12 : Résultats de regroupement de langues sur le jeu de données AfriSenti. Les langues non en gras sont les langues source uniquement dans le groupe, c'est-à-dire qu'elles ne participent qu'à l'entraînement multilingue mais sont évaluées dans un autre groupe de langues lors de l'inférence (voir la section 3.2 pour plus de détails).

p15-02.png

Tableau 13 : Résultats de regroupement par langue sur le jeu de données WikiAnn. Les 15 langues que nous étudions couvrent 6 familles de langues, tandis que nous utilisons K = 4 groupes pour notre expérience en suivant les travaux antérieurs de Shaffer (2021) pour une comparaison équitable.

p15-03.png

Tableau 14 : Résultats de regroupement de langues sur le jeu de données d'étiquetage Universal Dependency POS.

p16-01.png

Tableau 15 : Résultats de l'extraction des mots-clés.
