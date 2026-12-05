> Machine translation (fr) of "Designing and Contextualising Probes for African Languages" by Wisdom Aduah, Francois Meyer, https://aclanthology.org/2025.africanlp-1.7/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Conception et contextualisation de sondes pour les langues africaines

Wisdom Aduah, Francois Meyer

**Affiliations**  
Wisdom Aduah  
Francois Meyer  
African Institute for Mathematical Sciences  
South Africa  
Department of Computer Science  
University of Cape Town  
  


## Résumé

Les modèles de langage pré-entraînés (PLMs) pour les langues africaines s'améliorent continuellement, mais les raisons de ces progrès restent floues. Cet article présente la première enquête systématique sur le sondage des PLM pour la connaissance linguistique des langues africaines. Nous entraînons des sondes par couche pour six langues africaines typologiquement diverses afin d'analyser comment les caractéristiques linguistiques sont distribuées. Nous concevons également des tâches de contrôle, une méthode pour interpréter la performance des sondes, pour le jeu de données MasakhaPOS. Nous constatons que les PLM adaptés aux langues africaines encodent plus d'informations linguistiques sur les langues cibles que les PLM massivement multilingues. Nos résultats réaffirment les conclusions précédentes selon lesquelles l’information syntaxique au niveau des jetons se concentre dans les couches moyennes à dernières, tandis que l’information sémantique au niveau des phrases est distribuée à travers toutes les couches. Grâce à des tâches de contrôle et à des bases de sondage, nous confirmons que la performance reflète la connaissance interne des PLM plutôt que la mémorisation des sondes. Notre étude applique des techniques d'interprétabilité établies aux PLM de langue africaine. En faisant cela, nous mettons en lumière les mécanismes internes sous-jacents au succès de stratégies comme l'apprentissage actif et l'adaptation multilingue.

## 1 Introduction

Ces dernières années ont vu la prolifération des modèles de langage pré-entraînés (PLMs) dans divers domaines, y compris l'éducation, la santé et la finance (Hadi et al., 2024). La nature de boîte noire de ces modèles, associée à leur taille et à leur complexité croissantes, a suscité le sous-domaine croissant de l’interprétabilité du TALN (Luo et Specia, 2024). Ces méthodes visent à comprendre les mécanismes internes qui sous-tendent le succès et les échecs des PLM. L'une des premières méthodes d'interprétabilité à avoir gagné en popularité en TALN était le probing (Alain et Bengio, 2017), qui entraîne un classificateur sur les représentations intermédiaires des PLMs. Le probing mesure dans quelle mesure des caractéristiques linguistiques spécifiques, telles que les catégories grammaticales (POS) ou les concepts sémantiques, sont encodées dans les couches cachées.

p01-01.png

Figure 1: Performance de la sonde POS (sélectivité), moyenne sur 6 langues africaines.

p01-02.png

Figure 2: Gains de la sonde NER (sur des lignes de base aléatoires) à travers les couches, en moyenne sur 6 langues africaines.

Probing fournit des informations sur les mécanismes internes des PLM en révélant comment les modèles acquièrent, stockent et exploitent les informations linguistiques dans des couches cachées. Cela permet aux praticiens du TAL de mieux comprendre les mécanismes par lesquels les PLM réussissent certaines tâches, et peut également indiquer les raisons sous-jacentes de leurs échecs dans d'autres. Outre qu'il contribue à une compréhension plus large et linguistiquement fondée des calculs des PLM, le sondage a également le potentiel de contribuer à des gains de performance en guidant le processus de réglage fin pour les tâches en aval. Par exemple, savoir quelles couches encodent des propriétés spécifiques peut indiquer quelles couches devraient être ciblées pour l'ajustement fin, optimisant à la fois la performance et l'efficacité (Katinskaia et Yangarber, 2024).

p02-01.png

Tableau 1 : Couverture linguistique des PLM. ✩✩ indique qu'aucune donnée de la langue n'a été incluse dans le pré-entraînement ou l'adaptation. ★✩ montre que la langue a été incluse dans le modèle de base mais pas dans le modèle adapté. ★★ montre que le modèle a été soit pré-entraîné, soit adapté pour la langue.

Le probing est un outil établi dans l'interprétabilité du NLP, ayant été largement appliqué et étudié dans différents contextes. Un domaine où il n'a pas encore été appliqué est le corpus croissant de travaux sur les PLMs pour les langues africaines. La plupart des langues africaines sont sous-représentées dans les données de pré-entraînement des PLMs multilingues, ce qui limite leurs performances. Les efforts pour combler cet écart ont conduit au développement de PLM ciblant les langues africaines, telles que AfriBERTa (Ogueji et al., 2021), AfroLM (Dossou et al., 2022) et AfroXLMR (Alabi et al., 2022). Ces modèles tirent parti de stratégies telles que le transfert interlinguistique (Conneau et al., 2020), l’apprentissage actif (Dossou et al., 2022) et le réglage fin adaptatif multilingue (MAFT) (Alabi et al., 2022) pour améliorer les performances des langues à faibles ressources.

Malgré ces progrès, il existe une compréhension limitée de la façon dont ces PLM encodent les langues africaines en interne, un domaine où le sondage est prometteur. La plupart des recherches sur le probing ciblent des langues mieux dotées en ressources telles que l'anglais, le français et le russe (Arps et al., 2024; Katinskaia et Yangarber, 2024; Conneau et al., 2018; Hou et al., 2024). Des travaux antérieurs ont exploré certaines langues à faibles ressources, telles que le tagalog, l’hindi et le tamoul (Arora et al., 2023; Li et al., 2024), mais au meilleur de nos connaissances, il n’y a eu aucune recherche ciblant les langues africaines.

Dans cet article, nous menons la première étude de sondage systématique pour les PLM axés sur les langues africaines. Nous concevons des sondes pour l'étiquetage POS, la reconnaissance d'entités nommées (NER) et la classification des sujets d'actualité (NTC), en utilisant les ensembles de données MasakhaPOS (Dione et al., 2023), MasakhaNER (Adelani et al., 2022) et MasakhaNEWS (Adelani et al., 2023) respectivement. Nous entraînons des sondes sur sept modèles de langage masqués (listés dans le tableau 1), représentant différentes approches pour le développement de modèles de langage pour les langues à ressources limitées. Nous évaluons comment les informations syntaxiques et sémantiques sont encodées pour six langues africaines, qui couvrent différentes familles linguistiques et différents niveaux de disponibilité des données, comme indiqué dans le tableau 1.

Pour interpréter les précisions des sondes, il faut isoler la contribution des connaissances encodées par le modèle, par opposition à la sonde elle-même apprenant la tâche. Pour permettre une telle interprétabilité de la sonde pour les langues africaines, nous concevons une tâche de contrôle (Hewitt et Liang, 2019) pour MasakhaPOS. Les tâches de contrôle sont des tâches synthétiques qui mesurent dans quelle mesure les sondes peuvent apprendre une tâche sans connaissances encodées par le modèle. Notre tâche de contrôle permet aux chercheurs de contextualiser les résultats de sondage pour MasakhaPOS.

Nos principaux résultats peuvent être résumés comme suit :

1. La connaissance linguistique au niveau des mots (POS, NER) se concentre dans les couches intermédiaires, tandis que l'information au niveau de la phrase (NTC) est répartie.

2. L'inclusion des langues cibles dans le pré-entraînement ou l'adaptation multilingue améliore les performances de la sonde dans toutes les tâches.

3. Le transfert interlingue améliore les performances des sondes pour les langues absentes du pré-entraînement, mais dans une moindre mesure pour les familles de langues peu dotées.

## 2 Contexte

## PLMs pour les langues africaines

La modélisation multilingue a été exploitée de différentes manières pour construire des PLM pour les langues africaines. Le modèle massivement multilingue XLM-R (Conneau et al., 2020) est entraîné sur 100 langues, dont seulement 8 sont des langues africaines. AfroXLMR (Alabi et al., 2022) améliore les performances en adaptant XLM-R pour 17 langues africaines, tandis que Nguni-XLMR (Meyer et al., 2024) adapte XLM-R pour les quatre langues Nguni (isiXhosa, isiZulu, isiNdebele et Siswati). AfriBERTa (Ogueji et al., 2021) est un modèle plus petit pré-entraîné de zéro sur 11 langues africaines avec moins de 1 Go de données. AfroLM (Dossou et al., 2022) est également entraîné à partir de zéro sur 23 langues africaines, en utilisant l'apprentissage auto-actif (le modèle apprend à identifier les échantillons d'entraînement bénéfiques).

## Contextualisation des performances des sondes

Les sondes ne sont pas des mesures directes des connaissances encodées par le modèle, car la sonde elle-même peut contribuer à la performance en apprenant la tâche. Les études de sondage utilisent des lignes de base, telles que la prédiction de la classe majoritaire (Belinkov et al., 2017; Conneau et al., 2018) ou des sondes entraînées sur des représentations aléatoires (Zhang et Bowman, 2018; Conneau et al., 2018; Chrupała et al., 2020; Tenney et al., 2019b), pour contextualiser la performance.

Cependant, même des lignes de base aléatoires peuvent encoder des informations qu'un classificateur sophistiqué pourrait exploiter. En alternative, Hewitt et Liang (2019) proposent des tâches de contrôle : l'appariement de types de mots avec des étiquettes aléatoires pour neutraliser les informations linguistiques requises pour la tâche originale. Ils définissent la sélectivité comme la différence entre la précision de la tâche originale et celle de la tâche de contrôle. La sélectivité capture la contribution de la connaissance linguistique à la performance de la sonde, c'est donc une mesure plus fiable de la connaissance du modèle que les précisions brutes de la sonde. Pour permettre la contextualisation de la sonde pour les langues africaines, nous concevons une tâche de contrôle pour le jeu de données MasakhaPOS.

## 3 Cadre de sondage

## 3.1 Conception de la sonde

Certains travaux préconisent des sondes linéaires (Alain et Bengio, 2017 ; Hewitt et Liang, 2019), arguant qu’elles sont moins sujettes à la mémorisation, tandis que d’autres soutiennent que certaines caractéristiques linguistiques pourraient ne pas être linéairement séparables dans l’espace de représentation (Conneau et al., 2018 ; Pimentel et al., 2020).

Pour nos expériences, nous sélectionnons une sonde pour trouver un équilibre entre complexité et simplicité. Notre classificateur de sonde est un perceptron multicouche (MLP) avec une seule couche cachée de 50 neurones, que nous définissons formellement comme

p03-01.png

où x ∈ ℝ<sup>n</sup> est la représentation d'entrée, W<sub>1</sub> ∈ ℝ<sup>m×n</sup> est la matrice de poids de la couche cachée, W<sub>2</sub> ∈ ℝ<sup>k×m</sup> est la matrice de poids de la couche de sortie, b<sub>1</sub> ∈ ℝ<sup>m</sup> et b<sub>2</sub> ∈ ℝ<sup>k</sup> sont des vecteurs de biais, σ(·) est la fonction d'activation ReLu, et f(·) est une fonction softmax pour la prédiction d'étiquettes.

Pour l'étiquetage POS et la NER, nous définissons une tâche au niveau du mot comme une fonction f qui associe une séquence d'entrée X à une séquence de sortie Y. C'est-à-dire f : X ⟶ Y, où X est une séquence de représentations cachées contextualisées (plongements) du texte d'entrée, et Y est la séquence d'étiquettes de sortie correspondant aux mots encodés par X. Étant donné que certains mots sont segmentés en plusieurs sous-mots, nous utilisons le premier sous-mot de chaque mot pour représenter le mot dans le classifieur.

Pour la classification de sujets d'actualité (NTC), nous définissons une tâche au niveau de la phrase de manière similaire. Au lieu de transmettre les plongements lexicaux au classifieur de sonde, nous transmettons le plongement du token spécial pour la classification de séquence (par exemple, <s> pour XLM-R). Nous tronquons les entrées contenant plus de jetons que la longueur de séquence maximale des PLM.

## 3.2 Tâche de contrôle MasakhaPOS

Comme indiqué à la section 2, les tâches de contrôle (Hewitt et Liang, 2019) peuvent être utilisées pour contextualiser les résultats de la sonde. Une sonde pourrait atteindre une exactitude brute élevée en apprenant à associer des types de mots à des étiquettes, sans s'appuyer sur des connaissances linguistiques. Par exemple, un classifieur sonde pourrait apprendre à associer le plongement de « walk » à l'étiquette POS « verb », en apprenant la correspondance entre type de mot et étiquette (au lieu de la correspondance entre rôle syntaxique et étiquette). Hewitt et Liang (2019) proposent la sélectivité comme alternative à la précision brute. La sélectivité est définie comme la différence entre la précision de la tâche linguistique et la précision du contrôle. En tant que mesure, elle isole la contribution des connaissances linguistiques encodées par le modèle à la performance de la sonde.

Une tâche de contrôle est conçue en deux étapes:

1. Définissez le comportement de contrôle aléatoire pour chaque type de mot, c'est-à-dire attribuez une étiquette aléatoire à chaque mot du vocabulaire.

2. Étiquetez de manière déterministe le corpus de la tâche originale en fonction du comportement de contrôle, c'est-à-dire annoter chaque mot avec son étiquette aléatoire assignée.

Pour définir une tâche de contrôle pour MasakhaPOS, nous attribuons aléatoirement à chaque mot unique du jeu de données une étiquette POS aléatoire. Ensuite, nous utilisons cette cartographie synthétique pour ré-annoter le train / validation / test set. Selon Hewitt et Liang (2019), lors de la création de la cartographie aléatoire (le comportement de contrôle), nous échantillonnons les étiquettes POS selon leur distribution empirique dans le jeu de données MasakhaPOS original. Les tâches de contrôle sont conçues pour avoir à la fois une structure et un caractère aléatoire. Notre MasakhaPOS contient une structure dans la mesure où un type de mot est toujours associé à la même étiquette, mais l'attribution est aléatoire dans la mesure où elle est indépendante du rôle linguistique des mots.

## 3.3 Lignes de base des sondes NTC et NER

Les tâches de contrôle définissent le comportement de contrôle au niveau des mots, elles ne sont donc pas applicables aux tâches au niveau des phrases. Pour interpréter les sondes NTC, nous comparons les performances des sondes entraînées sur des PLM à celles entraînées sur des représentations contextuelles aléatoires. Suivant Hewitt et Manning (2019), nous utilisons un bi-LSTM non entraîné, et un pooling moyen des sorties au niveau des mots pour produire une seule représentation de phrase. Les sondes entraînées sur ces sorties peuvent exploiter les informations contextuelles, mais aucune connaissance linguistique.

NER est une tâche au niveau du mot, donc les tâches de contrôle pourraient vraisemblablement être conçues pour MasakhaNER. Cependant, la procédure est compliquée par le fait que NER est en fait une tâche de niveau span (les entités nommées peuvent s'étendre sur plusieurs mots). Il n'est pas évident de savoir comment étendre la conception du comportement de contrôle de Hewitt et Liang (2019) aux spans multi-mots. Pour contextualiser les résultats NER, nous réinitialisons au hasard les architectures de nos sept PLM sondés pour servir de lignes de base aléatoires (Zhang et Bowman, 2018; Conneau et al., 2018). Nous estimons la connaissance encodée par modèle en soustrayant le score F1 d'un modèle aléatoire du score F1 du PLM correspondant. Pour chaque couche, nous appelons cela le gain de la sonde par rapport à la ligne de base aléatoire.

## 4 Configuration expérimentale

## 4.1 Données

Tant MasakhaPOS (Dione et al., 2023) que MasakhaNER (Adelani et al., 2022) couvrent 20 langues africaines. MasakhaNEWS (Adelani et al., 2023) couvre 16 langues africaines et contient des articles de presse annotés avec l’un des sept labels thématiques (affaires, divertissement, santé, politique, religion, sports, technologie).

## 4.2 Langues

Les six langues de notre étude (swahili, igbo, haoussa, luganda, isiXhosa et naija pidgin) sont incluses dans les trois jeux de données Masakhane. Nous avons choisi ces langues spécifiquement pour couvrir plusieurs familles de langues, un large éventail de données disponibles et différents niveaux de représentation dans les PLM existants (comme indiqué dans le tableau 1). Comme le montre le tableau 2, les langues couvrent quatre familles linguistiques en Afrique orientale, occidentale et australe.

p04-01.png

Tableau 2: Les langues utilisées dans notre étude. Le nombre de jetons dans le corpus mC4 (Xue et al., 2021) sert à donner une indication de la disponibilité plus large des données.

## 4.3 PLMs

Les sept PLM sélectionnés pour notre étude représentent des approches établies pour le développement de PLM pour les langues africaines. XLM-R-base et XLM-R-large (Conneau et al., 2020) utilisent un prétrainement massivement multilingue, tandis qu'AfroXLMR-base, AfroXLMR-large (Alabi et al., 2022) et Nguni-XLMR-large (Meyer et al., 2024) adaptent XLM-R à un ensemble plus limité de langues africaines. Afro-XLMR adopte une approche d'adaptation plus large que Nguni-XLMR, qui se concentre uniquement sur les quatre langues nguni, un groupe de langues apparentées qui inclut l'isiXhosa. AfriBERTa (Ogueji et al., 2021) représente un pré-entraînement économe en mémoire – c'est notre plus petit modèle à la fois en nombre de paramètres et en taille de données d'entraînement. AfroLM (Dossou et al., 2022) représente un pré-entraînement efficace en échantillons, car son apprentissage auto-actif maximise les données disponibles en identifiant les échantillons d'entraînement bénéfiques.

## 5 Résultats

Nous traçons les résultats de sondage pour POS, NER et NTC respectivement dans la figure 3, la figure 4 et la figure 5. Nous rapportons et comparons les meilleurs résultats pour chaque langue, modèle et tâche dans le tableau 3.

## 5.1 POS Tagging

Nous évaluons nos sondes POS en fonction de la sélectivité, qui est calculée à l'aide de la tâche de contrôle MasakhaPOS décrite dans la sous-section 3.2. Comme le montre la figure 3, les PLM présentent une sélectivité positive dans toutes les couches pour toutes les langues, sauf dans le cas de l'Igbo. Cela s'aligne sur les résultats précédemment rapportés des PLM pour MasakhaPOS (Dione et al., 2023), où les précisions d'étiquetage POS pour l'Igbo étaient inférieures à celles de toutes les autres langues. Igbo appartient à la famille Volta-Niger, qui est sous-représentée dans les ensembles de données des sept modèles (comme le montre le tableau 4 en annexe). Cela limite les avantages du transfert croisé de langues pour l'Igbo.

p05-01.png

Figure 3: Sélectivité de la sonde pour le marquage POS (la différence entre la précision MasakhaPOS et la précision de la tâche de contrôle), dans toutes les couches et 6 langues africaines.

Pour toutes les autres langues, la sélectivité POS est systématiquement positive, indiquant que les rôles syntaxiques sont fiablement encodés dans les représentations cachées des PLM. Un schéma clair émerge dans la distribution des informations POS à travers les couches. La sélectivité de la sonde est faible dans les couches initiales, augmente progressivement dans les couches intermédiaires, atteint un pic et se stabilise dans les couches plus profondes, puis diminue légèrement dans les couches finales. Ce schéma s'aligne avec la littérature existante montrant que les couches intermédiaires-à-dernières encodent les caractéristiques syntaxiques plus efficacement (Rogers et al., 2020).

AfroLM se distingue par l’encodage d’une grande quantité d’informations POS, atteignant la sélectivité la plus élevée sur quatre des six langues. Bien que la raison exacte de cela soit inconnue, il est possible que l'apprentissage auto-actif soit utilisé pour sélectionner des exemples d'entraînement qui améliorent les connaissances syntaxiques du modèle pendant le pré-entraînement. Parmi les modèles plus profonds, AfroXLMR-large présente la plus grande connaissance synactique interne globale, atteignant même des scores de sélectivité raisonnables pour Igbo dans les couches plus profondes. La différence de sélectivité entre AfroXLMR et XLM-R met en évidence la capacité de l'adaptation multilingue à encoder des connaissances linguistiques sur des langues spécifiques. De même, Nguni-XLMR, présente les meilleures performances de sonde pour isiXhosa, l'une de ses quatre langues cibles.

Nous incluons les précisions brutes de sonde pour le marquage POS dans la figure 6 en annexe. Les précisions sont assez élevées, se comparant favorablement à la performance PLM rapportée précédemment pour MasakhaPOS (Dione et al., 2023).

## 5.2 NER

Pour contextualiser nos sondes NER, nous calculons la différence par couche entre les scores F1 des sondes entraînées sur des PLM et leurs homologues réinitialisées (décrites dans la sous-section 3.3). Comme le montre la figure 4, les sondes entraînées sur les PLM présentent systématiquement des gains de performance par rapport aux lignes de base aléatoires dans toutes les couches et toutes les langues. Les tendances générales observées pour les sondes NER sont similaires à celles des sondes POS. AfroXLMR réalise les gains de sonde les plus élevés dans différentes langues, tandis que Nguni-XLMR fait particulièrement bien pour isiXhosa. Comme dans l'étiquetage POS, la performance des sondes atteint son maximum dans les couches intermédiaires à ultérieures.

p06-01.png

Figure 4 : Gains de performance de la sonde pour l'étiquetage NER (améliorations F1 par rapport aux architectures PLM réinitialisées aléatoirement), sur toutes les couches et 6 langues africaines.

Nous observons également des preuves de représentation des connaissances interlingues. Le luganda n'est pas inclus dans les données de pré-entraînement d'AfroXLMR ni de Nguni-XLMR, mais tous deux présentent des gains de performance de sonde plus élevés pour le luganda qu'AfroLM, qui est pré-entraîné sur le luganda. Le luganda appartient à la famille des langues bantoues, qui est mieux représentée que les autres familles dans les données de pré-entraînement de nos PLM (comme le montre le tableau 4 en annexe). Cela montre que les PLM encodent les similitudes linguistiques entre les différentes langues. Cet apprentissage de la représentation interlingue est le mécanisme derrière la performance impressionnante en zéro-shot des PLM précédemment rapportée sur MasakhaNER (Adelani et al., 2022).

## 5.3 Classification de sujets d'actualité (NTC)

Pour contextualiser nos sondes NTC, nous comparons les précisions de classification des sondes entraînées sur des PLM et des sondes entraînées sur des bases aléatoires et contextuelles (décrites dans la sous-section 3.3). La figure 5 montre les précisions de la sonde parallèlement aux performances de base aléatoires. En ce qui concerne les POS et les NER, l'adaptation multilingue améliore les représentations au niveau des phrases pour les langues cibles. Au-delà de cela, les résultats de sondage NTC divergent des tendances rapportées pour POS et NER.

La précision de la sonde reste relativement constante entre les couches, ce qui correspond aux travaux précédents montrant que les informations sémantiques au niveau de la phrase sont réparties entre les couches (Tenney et al., 2019a). La seule exception est le luganda, qui présente une forte variance entre les couches et est la seule langue pour laquelle certaines couches du PLM tombent en dessous des performances de la sonde aléatoire. Nous ne sommes pas en mesure d'expliquer ce comportement. Il est possible que la rareté des données de Luganda (voir tableau 2) soit un facteur contributif et que, contrairement aux connaissances syntaxiques, les connaissances sémantiques interlinguistiques ne se transfèrent pas aussi efficacement.

## 5.4 Analyse des tendances entre les tâches

Le tableau 3 répertorie les résultats pour la couche la plus performante pour chaque PLM, dans toutes les langues et tâches. Pour chaque PLM et chaque langue, il indique également dans quelle mesure la langue est représentée par le modèle : (1) pas du tout incluse, (2) incluse dans le pré-entraînement mais pas dans l'adaptation, ou (3) incluse dans le pré-entraînement ou l'adaptation. Le tableau révèle des tendances qui se maintiennent pour les trois tâches.

L'adaptation multilingue est connue pour être une méthode fiable afin d'améliorer les performances en aval pour les langues peu dotées en ressources. Nos résultats montrent que cela est réalisé, en partie, en améliorant les représentations internes des langues cibles. AfroXLMR-large et Nguni-XLMR-large ont le plus grand nombre de couches performantes (six cas chacun). AfroXLMR-large performe le mieux sur le swahili, l'igbo et le haoussa, qui appartiennent tous trois à des familles de langues différentes. L'adaptation multilingue d'AfroXLMR est très efficace pour améliorer le codage des caractéristiques linguistiques dans des langues typologiquement diverses. Nguni-XLMR-large fonctionne mieux pour isiXhosa et Luganda (qui est également de la famille des langues bantoues). L'adaptation plus ciblée et orientée linguistiquement de Nguni-XLMR améliore efficacement les connaissances linguistiques pour un ensemble plus limité de langues apparentées.

p07-01.png

Figure 5 : Précision de la sonde pour la classification des sujets d'actualité (visualisée en comparaison avec une ligne de base contextuelle aléatoire) à travers toutes les couches et 6 langues africaines.

Une tendance nette dans le Tableau 3 est le fait que toutes les couches les plus performantes (sauf deux) apparaissent dans des PLM qui représentent les langues sondées lors de leur étape finale de pré-entraînement (soit pendant l'adaptation, soit lors du pré-entraînement sans adaptation ultérieure). Les performances de la meilleure couche (en gras dans le tableau) coïncident presque toujours avec une représentation linguistique maximale (★★). La seule exception est Luganda, pour laquelle Nguni-XLMR-large obtient deux meilleurs résultats. Bien que nous ayons précédemment discuté de preuves d'un apprentissage de représentations interlingues zero-shot, il est clair que l'inclusion des langues dans le pré-entraînement est essentielle pour encoder des connaissances syntaxiques et sémantiques spécifiques à la langue.

## 6 Conclusion

Cet article présente une analyse systématique des connaissances linguistiques encodées dans les PLM pour les langues africaines. Grâce à de vastes expériences de sondage à travers sept PLM et six langues africaines typologiquement diverses, nous mettons en évidence les tendances dans la façon dont les PLM représentent l'information syntaxique et sémantique. Pour contextualiser nos résultats, nous concevons une tâche de contrôle pour le marquage POS et employons des lignes de base initialisées au hasard pour comparer avec les résultats de sondage NER et NTC. Nous montrons que l'adaptation multilingue améliore de manière fiable les représentations cachées pour les langues cibles. Alors que les connaissances linguistiques au niveau des tokens sont principalement encodées dans les couches intermédiaires et plus profondes, les informations sémantiques au niveau de la phrase sont réparties sur les couches. Nous trouvons des preuves que l'apprentissage croisé de langues améliore les représentations pour les langues peu dotées en ressources, telles que le luganda, mais ne peut pas être considéré comme fiable pour les langues sous-représentées, telles que l'igbo. Nous espérons que ce travail inspirera des recherches supplémentaires à l'intersection de l'interprétabilité et du TAL pour les langues africaines.

p08-01.png

Tableau 3 : Performance de la meilleure couche pour chaque tâche de sondage, la meilleure performance globale par tâche étant indiquée en gras. Nous présentons cela en parallèle de la couverture linguistique du modèle pour montrer comment l'inclusion d'une langue améliore la performance de sondage. ✩✩ indique qu'aucune langue n'a été incluse dans le pré-entraînement ou l'adaptation, ★✩ montre que la langue était incluse dans le modèle de base mais pas dans le modèle adapté, tandis que ★★ montre que le modèle a été soit pré-entraîné, soit adapté pour la langue.

## Limites

Comme nous l’avons vu à la section 2, la conception des tâches de contrôle pour NER s’est avérée difficile. Alors que les tâches de contrôle sont principalement conçues pour des tâches au niveau des mots, NER présente des complications car les entités nommées couvrent souvent plusieurs mots. Il est donc difficile d'appliquer le cadre typique des tâches de contrôle d'une manière significative. À la place, nous nous sommes appuyés sur des lignes de base aléatoires, qui, bien que couramment utilisées, sont connues pour avoir certaines limitations (Belinkov, 2022; Hewitt et Liang, 2019).

Dans cette étude, nous avons utilisé le premier sous-mot comme entrée pour le classificateur afin d'aligner les jetons avec leurs représentations cachées. Cependant, même le choix de la stratégie de regroupement de sous-mots peut faire une différence dans la performance de sondage (Ács et al., 2021). D'autres stratégies de regroupement, telles que le dernier sous-mot, le regroupement moyen ou l'attention sur les sous-mots, pourraient fournir différentes perspectives, surtout pour les langues riches en morphologie avec des taux de tokenisation de sous-mots élevés. Les travaux futurs devraient systématiquement comparer les effets de différentes stratégies de regroupement de sous-mots à travers diverses tâches syntaxiques et sémantiques pour les langues africaines.

## Remerciements

Wisdom Aduah était un chercheur Google DeepMind à l'AIMS Afrique du Sud, dans le programme AI for Science Masters lorsqu'il a mené cette recherche.

## Notes

1 https://www.masakhane.io/

## Références

Judit Ács, Ákos Kádár, and András Kornai. 2021. Subword pooling makes a difference. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics, EACL 2021. Association for Computational Linguistics.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Guillaume Alain and Yoshua Bengio. 2017. Understanding intermediate layers using linear classifier probes.

Arnav Arora, Lucie-aimée Kaffee, and Isabelle Augenstein. 2023. Probing pre-trained language models for cross-cultural differences in values. In Proceedings of the First Workshop on Cross-Cultural Considerations in NLP (C3NLP), pages 114–130, Dubrovnik, Croatia. Association for Computational Linguistics.

David Arps, Laura Kallmeyer, Younes Samih, and Hassan Sajjad. 2024. Multilingual nonce dependency treebanks: Understanding how language models represent and process syntactic structure. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 7822–7844, Mexico City, Mexico. Association for Computational Linguistics.

Yonatan Belinkov. 2022. Probing Classifiers: Promises, Shortcomings, and Advances. Computational Linguistics, 48(1):207–219.

Yonatan Belinkov, Nadir Durrani, Fahim Dalvi, Hassan Sajjad, and James Glass. 2017. What do neural machine translation models learn about morphology? In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 861–872, Vancouver, Canada. Association for Computational Linguistics.

Grzegorz Chrupała, Bertrand Higy, and Afra Alishahi. 2020. Analyzing analytical methods: The case of phonology in neural models of spoken language. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4146–4156, Online. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Alexis Conneau, German Kruszewski, Guillaume Lample, Loïc Barrault, and Marco Baroni. 2018. What you can cram into a single $&!#* vector: Probing sentence embeddings for linguistic properties. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2126–2136, Melbourne, Australia. Association for Computational Linguistics.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Th'eog'ene Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Muhammad Usman Hadi, Qasem Al Tashi, Abbas Shah, Rizwan Qureshi, Amgad Muneer, Muhammad Irfan, Anas Zafar, Muhammad Bilal Shaikh, Naveed Akhtar, Jia Wu, et al. 2024. Large language models: a comprehensive survey of its applications, challenges, limitations, and future prospects. Authorea Preprints.

John Hewitt and Percy Liang. 2019. Designing and interpreting probes with control tasks. In Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

John Hewitt and Christopher D. Manning. 2019. A structural probe for finding syntax in word representations. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4129–4138, Minneapolis, Minnesota. Association for Computational Linguistics.

Jue Hou, Anisia Katinskaia, Lari Kotilainen, Sathianpong Trangcasanchai, Anh-Duc Vu, and Roman Yangarber. 2024. What do transformers know about government? In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 17459–17472, Torino, Italia. ELRA and ICCL.

Anisia Katinskaia and Roman Yangarber. 2024. Probing the category of verbal aspect in transformer language models. In Findings of the Association for Computational Linguistics, pages 3347–3366, United States. The Association for Computational Linguistics. Findings of the Association for Computational Linguistics : NAACL 2024; Conference date: 16-06-2024 Through 21-06-2024.

Daoyang Li, Mingyu Jin, Qingcheng Zeng, Haiyan Zhao, and Mengnan Du. 2024. Exploring multilingual probing in large language models: A cross-language analysis. Preprint, arXiv:2409.14459.

Haoyan Luo and Lucia Specia. 2024. From understanding to utilization: A survey on explainability for large language models. Preprint, arXiv:2401.12874.

Francois Meyer, Haiyue Song, Abhisek Chakrabarty, Jan Buys, Raj Dabre, and Hideki Tanaka. 2024. NGLUEni: Benchmarking and adapting pretrained language models for nguni languages. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 12247–12258, Torino, Italia. ELRA and ICCL.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Tiago Pimentel, Josef Valvoda, Rowan Hall Maudslay, Ran Zmigrod, Adina Williams, and Ryan Cotterell. 2020. Information-theoretic probing for linguistic structure. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4609–4622, Online. Association for Computational Linguistics.

Anna Rogers, Olga Kovaleva, and Anna Rumshisky. 2020. A primer in BERTology: What we know about how BERT works. Transactions of the Association for Computational Linguistics, 8:842–866.

Ian Tenney, Dipanjan Das, and Ellie Pavlick. 2019a. BERT rediscovers the classical NLP pipeline. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4593–4601, Florence, Italy. Association for Computational Linguistics.

Ian Tenney, Patrick Xia, Berlin Chen, Alex Wang, Adam Poliak, R Thomas McCoy, Najoung Kim, Benjamin Van Durme, Sam Bowman, Dipanjan Das, and Ellie Pavlick. 2019b. What do you learn from context? probing for sentence structure in contextualized word representations. In International Conference on Learning Representations.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Kelly Zhang and Samuel Bowman. 2018. Language modeling teaches you more than translation does: Lessons learned through auxiliary syntactic task analysis. In Proceedings of the 2018 EMNLP Workshop BlackboxNLP: Analyzing and Interpreting Neural Networks for NLP, pages 359–361, Brussels, Belgium. Association for Computational Linguistics.

## Informations sur les données

p12-01.png

Tableau 4 : Répartition des ensembles de données africains par famille de langues

## B Chiffres

p12-02.png

Figure 6: Précisions brutes pour le marquage POS.

p13-01.png

Figure 7 : Score F1 brut pour la reconnaissance d'entités nommées.
