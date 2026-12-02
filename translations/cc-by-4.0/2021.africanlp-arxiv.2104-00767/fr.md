> Machine translation (fr) of "Canonical and Surface Morphological Segmentation for Nguni Languages" by Tumi Moeng, Sheldon Reay, Aaron Daniels, Jan Buys, https://arxiv.org/abs/2104.00767, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Segmentation morphologique canonique et de surface pour les langues Nguni

Tumi Moeng, Sheldon Reay, Aaron Daniels, Jan Buys

**Affiliations**  
Tumi Moeng  
Sheldon Reay  
Aaron Daniels  
Jan Buys  
Department of Computer Science  
University of Cape Town, South Africa  
,

## Résumé

La segmentation morphologique consiste à décomposer les mots en morphèmes, les plus petites unités porteuses de sens d'une langue. Il s’agit d’une tâche importante du TALN pour les langues agglutinantes morphologiquement riches telles que le groupe linguistique Nguni d’Afrique australe. Dans cet article, nous étudions les modèles supervisés et non supervisés pour deux variantes de la segmentation morphologique : la segmentation canonique et la segmentation de surface. Nous entraînons des modèles séquence-à-séquence pour la segmentation canonique, où les morphèmes sous-jacents peuvent ne pas être égaux à la forme de surface du mot, et des Champs Aléatoires Conditionnels (CRF) pour la segmentation de surface. Les transformeurs surpassent les LSTM avec attention en segmentation canonique, obtenant un score F1 moyen de 72,5 % dans 4 langues. Les CRFs basés sur les caractéristiques surpassent les LSTM-CRFs bidirectionnels pour obtenir une moyenne de 97,1% F1 sur la segmentation de surface. Dans le cadre non supervisé, une approche basée sur l'entropie utilisant un modèle de langage LSTM au niveau des caractères échoue à surpasser un baseline Morfessor, tandis que sur certaines des langues, aucune des approches ne fonctionne beaucoup mieux qu'un baseline aléatoire. Nous espérons que les hautes performances des modèles de segmentation supervisée aideront à faciliter le développement de meilleurs outils de TALN pour les langues Nguni.

## 1 Introduction

La segmentation morphologique est la tâche de séparation des mots en leurs morphèmes composites, qui sont les plus petites unités porteuses de sens d'une langue (Creutz et al., 2007; Ruokolainen et al., 2013). Cette tâche est particulièrement importante lorsqu'elle est appliquée aux langues agglutinantes, qui ont des mots composés de morphèmes agrégeants, généralement sans apporter de modifications significatives à l'orthographe des morphèmes. L'obtention de ces morphèmes permet une analyse qui peut être appliquée à d'autres tâches de traitement automatique des langues (TAL) (Creutz et al., 2007). Par exemple, décomposer un mot en ses morphèmes composites avant la traduction, ou générer ces morphèmes un à la fois, pourrait conduire à une traduction plus précise, en particulier dans un scénario à faibles ressources où des données d'entraînement limitées sont disponibles. L'analyse morphologique pourrait également être utilisée dans le développement d'outils qui pourraient bénéficier aux apprenants de langues et aider les linguistes qui font des recherches sur ces langues.

p01-01.png

Figure 1 : Un mot isiZulu avec ses segmentations canoniques et de surface.

Dans cet article, nous développons des modèles de segmentation morphologique pour les langues Nguni, un groupe de langues d'Afrique australe à faibles ressources. Nous entraînons des modèles supervisés et non supervisés pour l'isiNdebele, l'isiXhosa, l'isiZulu et le siSwati, qui sont tous des langues officielles d'Afrique du Sud. La segmentation morphologique est particulièrement applicable aux langues Nguni car elles sont agglutinantes et écrites conjonctivement (Taljard et Bosch, 2006; Bosch et Pretorius, 2017). Le seul travail antérieur dont nous avons connaissance et qui repose sur les jeux de données que nous utilisons est une approche basée sur des règles (Eiselen et Puttkammer, 2014), que nos modèles supervisés surpassent considérablement. Cotterell et al. (2015) ont entraîné un CRF semi-Markov pour la segmentation de l'isiZulu, mais ont utilisé un corpus différent (Spiegler et al., 2010).

Nous étudions les modèles supervisés de séquence à séquence (Sutskever et al., 2014; Bahdanau et al., 2015; Vaswani et al., 2017) ainsi que les Champs Aléatoires Conditionnels (CRFs; Lafferty et al., 2001; Lample et al., 2016; Ma et Hovy, 2016) pour la segmentation. Pour les modèles de séquence à séquence, nous interprétons le processus de transformation d'un mot en sa forme segmentée comme un problème de transduction de séquence au niveau des caractères, qui s'est avéré efficace lorsqu'il est appliqué à d'autres langues (Wang et al., 2016; Shao, 2017; Ruzsics et Samardžić, 2017). Les modèles séquence-à-séquence sont capables de gérer des séquences d'entrée et de sortie de longueurs différentes, et par conséquent de traiter la segmentation canonique, où un morpheme peut ne pas être égal au segment du mot auquel il correspond tel qu'écrit (Kann et al., 2016). Les CRF sont d'autre part appropriés pour la segmentation de surface, où les morphèmes sont une segmentation pure de l'orthographe du mot. La Figure 1 montre un exemple d'un mot avec ses segmentations canonique et de surface.

Les résultats de la segmentation canonique montrent que le LSTM bidirectionnel avec attention surpasse le LSTM sans attention, tandis que le Transformer conduit à la meilleure performance sur toutes les langues, avec une F1 moyenne de 72,5%. Pour la segmentation de surface, le CRF basé sur les caractéristiques obtient une moyenne F1 de 97,1 % sur les 4 langues, comparé à 94,8 % pour le Bi-LSTM CRF.

Nous avons également mis en œuvre une approche non supervisée basée sur l'entropie pour la segmentation de surface morphologique, basée sur des modèles de langage LSTM basés sur des caractères dans les directions avant et arrière. Nous avons expérimenté différentes fonctions objectives basées sur l'entropie pour la segmentation, mais aucune n'a surpassé la ligne de base de Morfessor. Pour certaines des langues, aucune des deux approches ne fonctionne beaucoup mieux qu'une base de référence aléatoire.

## 2 Contexte : Segmentation morphologique

## 2.1 Langues nguni

Le groupe linguistique Nguni comprend un certain nombre de langues parlées en Afrique australe. L'isiZulu, l'isiXhosa, l'isiNdebele (sud) et le siSwati sont toutes des langues officielles de l'Afrique du Sud et constituent la majorité des locuteurs Nguni (avec le Ndebele du nord du Zimbabwe). Ces langues sont étroitement liées les unes aux autres, le siSwati étant un peu plus éloigné des autres, et le vocabulaire du ndebele étant plus influencé par les langues sotho-tswana voisines. Toutes ces langues peuvent être décrites comme ayant peu de ressources (Spiegler et coll., 2008; Bosch et coll., 2008; Bosch et Pretorius, 2017). Les langues nguni sont agglutinantes et sont écrites conjonctivement, ce qui signifie que les mots peuvent être composés de nombreux morphèmes écrits sans séparation (Spiegler et al., 2008; Bosch et al., 2008). La signification d'un mot est une fonction de tous ses morphèmes. Par conséquent, l'extraction des morphèmes est essentielle pour l'analyse syntaxique et diverses formes de traitement ultérieur du texte de ces langues.

Voici un exemple d'agglutination en isiZulu (Bosch et Pretorius, 2017) :

-phind-a - « répéter »

-phind-is-a - « faire répéter »

-phind-el-el-a - « répéter encore et encore »

## 2.2 Segmentation morphologique

Nous distinguons deux façons de segmenter un mot w, la segmentation de surface et la segmentation canonique (Cotterell et al., 2016):

Segmentation de surface : w est segmenté en une séquence de sous-chaînes, qui, lorsqu'elles sont concaténées, donneront w.

Segmentation canonique : w est analysé comme une séquence de morphèmes canoniques représentant les formes sous-jacentes des morphèmes, qui peuvent différer de leur manifestation orthographique.

Les segments canoniques correspondent aux morphèmes sous-jacents utilisés par les linguistes, et peuvent être plus informatifs pour l'analyse en aval que la segmentation de surface pure (Cotterell et al., 2016).

## 2.3 Données

Les annotations morphologiques utilisées dans cet article proviennent des corpus de textes annotés du Centre national de la technologie humaine (NCHLT; Eiselen et Puttkammer, 2014). Nous utilisons les corpus isiNdebele, isiXhosa, isiZulu et siSwati qui sont annotés avec des segmentations morphologiques canoniques. Les morphèmes sont également étiquetés avec leurs fonctions grammaticales, mais dans ce document, nous ne considérerons que la tâche de segmentation et non la tâche d'étiquetage.

p03-01.png

Tableau 1 : Tailles des ensembles de données de segmentation morphologique (nombre de mots) après prétraitement.

L'annotation originale pour le mot isiZulu ngezinkonzo est la suivante, où les étiquettes de morphème sont données entre crochets:

p03-02.png

Les données consistent en texte courant annoté. Nous traitons les données pour extraire un ensemble de mots annotés. Nous excluons la ponctuation, les nombres, et les mots qui ne sont pas segmentés dans les annotations (car beaucoup d'entre eux ne sont en réalité pas annotés ou sont des mots empruntés). Les données sont fournies avec une séparation entre ensemble d'entraînement et ensemble de test. Nous nous assurons qu'il n'y a pas de chevauchement entre les ensembles d'entraînement et de test en supprimant tous les mots apparaissant dans les deux textes des données d'entraînement. Cela garantit que nous évaluons la capacité des modèles à généraliser à des mots non vus. Nous avons séparé un ensemble de développement de l'ensemble d'entraînement de la même manière. La taille des ensembles de données traités est indiquée au tableau 1.

## 2.4 Générer des segmentations de surface

Nous mappons les annotations de segmentation canonique de manière heuristique aux segmentations de surface correspondantes. Nous vérifions d'abord si la forme canonique dés-segmentée est la même que le mot orthographique, auquel cas les segmentations canonique et de surface sont équivalentes. Sinon, nous calculons les opérations d'édition minimale de distance de Levenshtein de la forme canonique dés-segmentée au mot orthographique. Les opérations sont contraintes de telle sorte que chaque caractère du mot d'entrée corresponde à un caractère de la forme canonique désegmentée. Par exemple, dans la figure 1, les opérations d'édition consistent à supprimer le morphème à un seul caractère "i" et à remplacer le premier "a" par "e".

Enfin, la séquence des opérations d'édition est traitée pour aligner les segments canoniques sur les segments de surface. Cela permet de détecter la suppression des segments canoniques et de mapper les limites des morphèmes dans la forme canonique à l'orthographe pour créer la segmentation de surface.

Nous avons calculé un certain nombre de statistiques pour déterminer l'efficacité de la méthode d'obtention de segmentations de surface. En moyenne sur les quatre langues, 45 % des segmentations canoniques des mots diffèrent de leurs segmentations de surface. Parmi toutes les opérations d'édition, 38,83 % des opérations étaient des opérations de remplacement, et les 61,17 % restants étaient des opérations de suppression. Enfin, parmi tous les segments générés dans la forme de surface, 60,26 % des segments sont égaux au morphème correspondant dans la forme canonique.

## 2.5 Évaluation

Les modèles de segmentation sont évalués en utilisant la précision, le rappel et le score F1 des morphèmes identifiés pour chaque mot, comparés à ceux de la segmentation annotée. Nous suivons Cotterell et al. (2016) en traitant la segmentation comme un ensemble de morphèmes à des fins d'évaluation et en calculant le micro-F1 sur l'ensemble de test. Cela contraste avec l'approche traditionnelle de l'évaluation de la segmentation morphologique avec la précision d'identification des limites de morphèmes. Cette méthode n'est pas applicable à la segmentation canonique, et nous pensons que baser l'évaluation directement sur l'identification des morphèmes est un meilleur reflet de l'exactitude sur cette tâche.

## 3 Segmentation canonique avec les modèles séquence-à-séquence

Nous appliquons un modèle d'encodeur-décodeur de réseau neuronal récurrent (RNN) avec attention (Bahdanau et al., 2015) ainsi qu'un modèle d'encodeur-décodeur Transformer (Vaswani et al., 2017) à la tâche de segmentation morphologique canonique. La tâche est formulée comme transduisant la séquence de caractères du mot donné en une séquence de caractères de sortie composée de la forme canonique du mot avec les limites du segment.

## 3.1 Bi-LSTM avec Attention

Dans un encodeur-décodeur basé sur RNN (Sutskever et al., 2014), l'encodeur est un RNN qui traite la séquence d'entrée x séquentiellement, mettant à jour l'état caché du RNN après la lecture de chaque élément d'entrée. Le décodeur est un autre RNN qui utilise l'état caché final de l'encodeur comme son état caché initial pour générer la séquence de sortie. A chaque pas de temps, la sortie précédente générée par le décodeur est réinjectée dans le RNN, qui produit alors le symbole de sortie suivant, jusqu'à ce qu'une séquence de sortie complète ait été générée. Nous utilisons des RNN avec des cellules de mémoire à long-court-terme (LSTM) (Hochreiter et Schmidhuber, 1997) pour éviter la disparition ou l'explosion des gradients.

L'encodeur peut être étendu pour être bidirectionnel (Schuster et Paliwal, 1997), encodant la séquence en utilisant des LSTM séparées en avant et en arrière. Pour chaque élément d'entrée x<sub>j</sub>, l'encodeur produit les couches cachées →h<sub>j</sub> et ←h<sub>j</sub> en utilisant un RNN bidirectionnel. La concaténation de ceux-ci, h<sub>j</sub>, peut être vue comme une représentation contextuelle de x<sub>j</sub>.

Pour surmonter les limitations de l'utilisation d'un seul vecteur de contexte fixe pour encoder l'ensemble de la séquence d'entrée, un mécanisme d'attention peut être utilisé, ce qui permet au modèle de déterminer dynamiquement sur quelles parties de la séquence d'entrée se concentrer au fur et à mesure que la séquence est parcourue (Bahdanau et al., 2015). Le mécanisme d'attention calcule un score d'alignement e<sub>ij</sub> entre l'entrée à la position j et la sortie à la position i, en utilisant un réseau à propagation avant (feed-forward) a :

p04-01.png

où s<sub>i−1</sub> est la sortie de l'étape précédente du décodeur et h<sub>j</sub> est la représentation de l'encodeur à l'étape de temps j. Les scores d'alignement sont normalisés avec la fonction softmax, et le vecteur de contexte c<sub>i</sub> à l'étape de temps i du décodeur est calculé comme une moyenne pondérée des représentations de l'encodeur h<sub>j</sub>:

p04-02.png

Le décodeur utilise donc le mécanisme d'attention pour calculer dynamiquement une représentation vectorielle de contexte de la séquence d'entrée plutôt que d'utiliser l'état caché final (fixe) de l'encodeur.

## 3.2 Transformer

Le Transformer est un modèle de séquence qui n'utilise pas la récurrence et repose plutôt sur le concept de l'auto-attention (Vaswani et al., 2017). Dans le cadre encodeur-décodeur, l'encodeur transformer utilise l'attention multi-têtes pour calculer l'auto-attention sur la séquence d'entrée. Le décodeur utilise deux blocs d'attention multi-têtes, sur lui-même et sur l'encodeur. Le masquage est utilisé pour empêcher le premier bloc de calculer l'auto-attention sur les positions du décodeur qui suivent la position de séquence courante. Un bloc de transformer est constitué de couches d'auto-attention multi-têtes et de couches de feed-forward alternées. L'auto-attention peut être calculée en parallèle, augmentant l'efficacité computationnelle. En raison de l'absence de récurrence, les embeddings positionnels sont utilisés pour encoder l'ordre des éléments de séquence dans l'encodeur et le décodeur.

## 3.3 Configuration expérimentale

Le BiLSTM avec attention a été mis en œuvre en adaptant une base de code PyTorch existante pour prendre en charge la transduction au niveau des caractères et un encodeur bidirectionnel. Le Transformer a été implémenté dans la même base de code. À mesure que le modèle génère une segmentation de sortie, il génère "-" pour indiquer une limite de morphème. Comme ligne de base nous utilisons un encodeur-décodeur sans attention. Chaque modèle a été entraîné sur le jeu de données pour chaque langue indépendamment.

Sur la base de l'ajustement des hyperparamètres, la taille des lots a été fixée à 32 ou 64 pour les modèles Transformer et BiLSTM+Attention. Les meilleurs taux d'apprentissage ont été de 0,0001 pour le biLSTM avec attention, et de 0,0005 pour le Transformer. La dimension cachée pour les deux modèles a été fixée à 256, et le dropout a été appliqué avec un taux de 0,3. Le biLSTM avec attention a utilisé 2 couches. Adam (Kingma et Ba, 2017) s’est avéré être un meilleur optimiseur que Stochastic Gradient Descent pour les deux modèles.

Afin de comparer avec les travaux antérieurs, nous avons exécuté les segmentateurs à base de règles NCHLT (Eiselen et Puttkammer, 2014), qui ont utilisé le même corpus d'apprentissage (original) pour le développement du modèle, sur notre ensemble de test. Les systèmes produisent un ensemble de plusieurs segmentations possibles pour certains mots ; nous calculons une limite supérieure de performance en choisissant la segmentation ayant le score le plus élevé lorsque plusieurs options sont données.

## 3.4 Résultats

Le tableau 2 montre les performances de segmentation canonique de chaque modèle sur chaque langue. Eiselen et Puttkammer (2014) ont rapporté des scores F1 de 82 % à 85 % pour le modèle à base de règles NCHLT sur les langues nguni. Cependant, ils n'expliquent pas pleinement leur configuration expérimentale et si ou comment ils désambiguïsent entre les multiples sorties du système. Les systèmes basés sur des règles sont nettement moins performants que n'importe lequel de nos modèles, en dépit du fait que nous rapportons une limite supérieure sur ses performances. L'écart est plus étroit sur la précision que sur le rappel. Le système basé sur des règles a une précision plus élevée que le modèle basé sur LSTM sur isiNdebele, mais partout ailleurs nos modèles fonctionnent mieux. Les systèmes à base de règles produisent des segmentations canoniques, mais ils produisent des segmentations correspondant à la forme de surface pour 92,7 % des mots dans l'ensemble de test (moyenné sur les 4 langues), tandis que dans les annotations de référence (gold) seulement 73,6 % ont des segmentations dont les morphèmes sont égaux à leurs formes de surface.

p05-01.png

Tableau 2 : Résultats de segmentation canonique. La Précision (P), le Rappel (R) et les Scores F1 (F1) sont donnés en pourcentages. La première ligne pour chaque modèle rapporte la moyenne sur les 4 langues. Pour les systèmes à base de règles, nous rapportons la limite supérieure d'exactitude parmi les segmentations possibles produites.

Le modèle Bi-LSTM+Attention fonctionne mieux que le LSTM encodeur-décodeur pour les quatre langues, avec une augmentation moyenne du score F1 de 4,82 %. Le siSwati, qui avait une longueur de mot moyenne de 7 dans l’ensemble de données (comparée à 9 pour les trois autres langues), a atteint la plus forte augmentation des quatre langues avec une augmentation de 8,67%.

Le modèle Transformer a montré les meilleurs résultats dans toutes les langues et métriques. Il a surpassé le modèle LSTM de référence de 11,95 % et le modèle Bi-LSTM+Attention de 7,13 %. Le score F1 pour isiZulu s'est amélioré de 9,7 points de pourcentage, passant de 65,37 % à 74,06 %. Cela montre la capacité du modèle à apprendre des caractéristiques au sein de la langue peu dotée. Le Transformer a bien fonctionné dans un environnement à faibles ressources, et plus de données amélioreraient probablement ses performances encore davantage. La performance du transformeur a également été la plus cohérente entre les langues : ses scores F1 ont le plus faible écart type parmi les trois modèles. Les résultats du Transformer montrent que s'appuyer uniquement sur l'attention est une approche réalisable pour la segmentation morphologique. Le tableau 3 présente des échantillons de résultats des trois modèles comparés au résultat cible.

p05-02.png

Tableau 3 : Exemples de résultats du modèle pour la segmentation canonique, comparés à la segmentation cible (de référence).

p05-03.png

Figure 2 : Distributions d'attention de deux des têtes d'attention du Transformer.

La figure 2 montre deux des 8 têtes d'attention encodeur-décodeur du modèle Transformer. Les matrices d'attention montrent que le mécanisme d'attention est capable d'aligner les segments d'entrée sur les morphèmes de sortie correspondants; cela peut être observé de manière cohérente à travers les têtes d'attention.

Les résultats montrent que dans un contexte peu doté, les modèles sont capables d'apprendre et d'extraire des caractéristiques des langues à un niveau satisfaisant. Néanmoins, la taille des ensembles de données offre la meilleure explication de la raison pour laquelle les modèles n'ont pas atteint des précisions plus élevées. isiNdebele a le plus petit ensemble d'entraînement, ainsi que les performances les plus faibles sur tous les modèles. Le siSwati a également un ensemble de données plus petit, mais les mots sont plus courts et par conséquent il y a moins de segments, ce qui rend le problème plus simple.

Par conséquent, la performance la plus élevée des modèles basés sur l'attention est sur le jeu de données siSwati. En revanche, le modèle basé sur des règles et la LSTM de base fonctionnent relativement moins bien sur siSwati.

## 4 Segmentation de surface avec des champs aléatoires conditionnels

## 4.1 CRF

Les champs aléatoires conditionnels (CRF) sont une classe de modèles d'étiquetage de séquences discriminatifs, probabilistes et à normalisation globale (Lafferty et al., 2001). Nous appliquons des CRF traditionnels basés sur des caractéristiques (log-linéaires) ainsi que des CRF neuronaux basés sur des LSTM bidirectionnelles à la tâche de segmentation morphologique de surface. Un CRF prend une séquence X en entrée et estime la distribution de probabilité P (Y |X), où Y est une séquence de la même longueur que X. Chaque étiquette y dans Y correspond à un jeton d'entrée x.

Pour la segmentation morphologique, l'entrée est le mot, représenté comme une séquence de caractères, et la sortie est une séquence d'étiquettes codant la segmentation. Les étiquettes possibles sont B, M, E et S, représentant respectivement si le caractère est le début d'un nouveau morpheme, une partie du morpheme actuel, la fin du morpheme actuel ou un morpheme de longueur unique.

Un CRF calcule un score de caractéristique s(X, y<sub>i</sub>, y<sub>i+1</sub>) pour chaque position i. C'est-à-dire qu'il note chaque assignation possible d'une paire d'étiquettes dans des positions adjacentes, de sorte que les probabilités des étiquettes sont corrélées les unes avec les autres et non indépendantes. Le score total non normalisé que le CRF attribue à une séquence d'étiquettes donnée Y est :

p06-01.png

La probabilité peut ensuite être calculée en normalisant le score sur Y<sup>|X|</sup>, l'ensemble de toutes les séquences d'étiquettes possibles de même longueur que X :

p06-02.png

La sommation doit être calculée efficacement pendant l'entraînement : cela peut être fait en utilisant la programmation dynamique avec l'algorithme forward. Pendant les tests, le modèle utilise un algorithme de programmation dynamique connexe connu sous le nom d'algorithme de Viterbi pour calculer la séquence d'étiquettes ayant le score le plus élevé pour une entrée donnée. Le temps d'exécution du programme dynamique est quadratique par rapport au nombre de labels possibles, mais ici il s'agit d'un petit ensemble.

## 4.2 Bi-LSTM CRFs

Un CRF traditionnel est un modèle log-linéaire avec un grand nombre de caractéristiques éparses, généralement à valeur binaire, conçues manuellement. Le modèle apprend un poids pour chaque caractéristique. Alternativement, la fonction de notation peut également être paramétrée à l'aide de réseaux de neurones, qui peuvent apprendre les caractéristiques à la place. Nous utilisons un LSTM bidirectionnel (Hochreiter et Schmidhuber, 1997) pour encoder la séquence d'entrée. Notre Bi-LSTM CRF suit les travaux précédents sur l'étiquetage de séquences neuronales (Lample et al., 2016 ; Ma et Hovy, 2016).

Pour implémenter la fonction de score CRF, la sortie du Bi-LSTM est représentée par une matrice P de dimensions n par k, où n est le nombre de mots dans la séquence et k est le nombre d'étiquettes dans l'alphabet d'étiquettes. Chaque élément P<sub>ij</sub> représente le score (non normalisé) de l'attribution de l'étiquette y = j (comme index dans le vocabulaire des étiquettes) à x. Le score CRF est défini comme

p06-03.png

où A est une matrice carrée apprise de dimension L + 2, où L est le nombre d'étiquettes dans l'alphabet d'étiquettes, et les 2 étiquettes ajoutées représentent le début et la fin de la séquence (Lample et al., 2016).

## 4.3 Mise en œuvre

Notre implémentation du CRF basé sur des caractéristiques utilise la bibliothèque sklearn-crfsuite. Les caractéristiques utilisées sont les n-grammes de caractères avec n dans la plage de 0 à 6, si le caractère est une voyelle ou une consonne, et si le caractère est en majuscule ou en minuscule. Nous adaptons une implémentation existante de Bi-LSTM-CRF adaptée à la tâche de segmentation.

Pour le CRF basé sur les caractéristiques, nous avons réglé le choix des caractéristiques, epsilon (qui détermine la condition de convergence) et le nombre d'itérations d'entraînement. Les meilleurs hyperparamètres étaient un epsilon de 1e-7 et un maximum de 160 itérations d'entraînement.

Pour le CRF Bi-LSTM, nous avons ajusté le nombre d'époques d'entraînement et le taux d'apprentissage. Les meilleurs modèles ont été entraînés pendant 20 époques, avec un taux d'apprentissage de 9e-4 pour l'isiXhosa et l'isiZulu, et de 4e-4 pour l'isiNedebele et le siSwati.

## 4.4 Résultats

Le tableau 4 présente les résultats des deux modèles de CRF sur la tâche de segmentation de surface. Le CRF basé sur des caractéristiques a donné des performances très élevées dans la tâche de segmentation de surface avec un score F1 moyen de 97,13 %. Étonnamment, la performance du CRF Bi-LSTM est inférieure de plus de 3%, avec un score F1 moyen de 93,81% dans les quatre langues. L'écart est sensiblement plus grand sur le siSwati que sur les autres langues, avec un score F1 inférieur d'environ 5 %. Une des raisons possibles de la moindre performance du CRF BiLSTM est la petite taille de l'ensemble de données. Contrairement aux modèles de séquence à séquence, les performances chutent sur SiSwati plutôt que sur isiNdebele, ce qui suggère qu'il peut être plus difficile d'ajuster le CRF sur des séquences courtes que les modèles de séquence à séquence.

Bien que non directement comparables, Cotterell et al. (2015) ont rapporté un F1 de 90,16 % pour la segmentation de surface de l'isiZulu en utilisant un CRF semi-Markov sur le corpus Ukwabelana. Cependant, en plus d'utiliser un corpus différent, ils ont effectué un entraînement semi-supervisé en utilisant seulement 1 000 exemples d'entraînement annotés (avec un corpus non annoté plus important). Pour les travaux futurs, nous aimerions étudier davantage dans quelle mesure l'écart de performance entre la segmentation canonique et la segmentation de surface est dû aux modèles par rapport à la difficulté inhérente plus grande de la tâche de segmentation canonique.

## 5 Segmentation non supervisée

La segmentation non supervisée est importante pour les langues peu dotées en ressources, car les annotations morphologiques sont indisponibles pour la plupart d'entre elles. Nous utilisons Morfessor (Creutz et Lagus, 2007), un modèle largement utilisé pour la segmentation non supervisée, pour comparer la segmentation non supervisée sur ces ensembles de données, en suivant la même configuration de prétraitement et d'évaluation que pour la segmentation de surface supervisée. Nous utilisons le modèle Morfessor-Baseline, qui utilise un critère d'optimisation de segmentation basé sur la longueur minimale de description. Nous comparons cela à une ligne de base de segmentation aléatoire qui insère des frontières de segments à des positions aléatoires dans un mot, comme moyen de vérifier si les modèles non supervisés apprennent quelque chose d'utile. Nous avons également implémenté un modèle basé sur l'entropie, suivant les travaux antérieurs sur la segmentation non supervisée de l'isiXhosa (Mzamo et al., 2019a,b).

p07-01.png

Tableau 4 : Résultats pour la tâche de segmentation de surface.

## 5.1 Modèle basé sur l'entropie

Shannon (1948) a introduit le concept d'entropie, qui mesure la quantité d'information produite par un événement ou un processus. L'entropie conditionnelle de x<sub>i</sub> dans une séquence x<sub>1:i</sub> pour un modèle de probabilité donné P(x|x<sub>1:i-1</sub>) peut être définie comme

p07-02.png

où x∗ est l'ensemble des valeurs possibles de l'élément de séquence x.

L'intuition derrière la segmentation morphologique basée sur l'entropie est qu'à l'intérieur d'un morphème, chaque caractère suivant sera moins surprenant (donc aura une entropie inférieure) que le précédent, tandis qu'au début d'un nouveau morphème l'entropie augmentera car le caractère est moins prévisible.

Les travaux antérieurs ont utilisé des modèles de langage à n-grammes de caractères lissés pour estimer l'entropie (Mzamo et al., 2019a,b). Ici, nous utilisons un modèle de langage LSTM au niveau des caractères qui encode l'ensemble du mot, apprenant à estimer les probabilités des caractères successifs. Nous avons entraîné des modèles de langage dans les directions avant (de gauche à droite) et arrière. Ces modèles sont utilisés pour obtenir les entropies gauche et droite des mots, respectivement. Nous avons entraîné des LSTM à 2 couches avec une taille d'état caché de 200, un taux d'abandon de 0,2 et un SGD avec un taux d'apprentissage initial de 20 qui diminue pendant l'entraînement.

p08-01.png

Tableau 5 : Les scores de Précision (P), de Rappel (R) et F1 pour la segmentation morphologique non supervisée.

Nous avons expérimenté un certain nombre de fonctions objectives différentes qui utilisent les entropies pour décider où segmenter un mot. Nous avons constaté que la meilleure stratégie était de considérer la somme des entropies gauche et droite à chaque position de caractère et d'insérer une limite de segment si la somme dépasse les constantes déterminées expérimentalement. Nous appelons ce modèle l'entropie constante. Les constantes 4, 3, 12 et 2.5 ont été utilisées respectivement pour l'isiNdebele, le siSwati, l'isiXhosa et l'isiZulu.

Nous avons également expérimenté l’insertion d’une limite de segment basée sur l’augmentation de l’entropie entre les positions adjacentes, ainsi qu’un objectif qui compare la somme des entropies gauche et droite à la moyenne sur toutes les entropies du mot pour effectuer un seuillage relatif. Celles-ci sont similaires aux fonctions objectives proposées par Mzamo et al. (2019b). Cependant, dans nos expériences, l'objectif d'entropie constante a fonctionné sensiblement mieux que l'une ou l'autre de ces approches.

## 5.2 Résultats

Les résultats pour les modèles non supervisés sont présentés au tableau 5. Nos modèles basés sur l'entropie ne surpassent pas la ligne de base de Morfessor. L'approche basée sur l'entropie surpasse le baseline aléatoire de 7,22 % en moyenne, mais était 1,96 % inférieure à Morfessor.

Les résultats suggèrent qu'il existe des différences structurelles substantielles entre les langues. En particulier, les deux modèles fonctionnent considérablement mieux sur le siSwati que sur les autres langues. Cela pourrait s'expliquer en partie par le fait que les mots siSwati ont moins de segments en moyenne que les autres langues. Le modèle basé sur l'entropie surpasse Morfessor sur SiSwati, avec un rappel particulièrement élevé de 58,8%. Les deux modèles ne fonctionnent que légèrement au-dessus de la ligne de base aléatoire pour isiNdebele et isiZulu. Pour l'isiXhosa, le modèle d'entropie a une performance tout aussi faible, tandis que Morfessor fait 10 % mieux, indiquant qu'il a pu apprendre davantage de structure de la langue que notre modèle.

Mzamo et al. (2019b,a) ont également constaté que les modèles basés sur l'entropie ne surpassent pas Morfessor, bien que les leurs étaient basés sur des modèles de langage n-grammes plutôt que sur des LSTMs. Ils ont rapporté des scores atteignant 77 % d'exactitude d'identification des frontières. Nous avons obtenu des résultats similaires lors de l'évaluation de Morfessor en utilisant cette métrique, mais sur la métrique F1 basée sur les morphèmes, les résultats sont beaucoup plus faibles.

## 6 Conclusions

Nous avons développé des modèles supervisés pour la segmentation de surface et canonique, ainsi qu'un modèle de segmentation non supervisé, pour 4 langues nguni. Les modèles de séquence à séquence ont surpassé un baseline basé sur des règles pour la segmentation canonique avec une large marge, les Transformers obtenant les meilleures performances. Le CRF basé sur des caractéristiques a obtenu des précisions très élevées sur la tâche de segmentation de surface, avec un score F1 moyen de 97,1 %, surpassant le CRF Bi-LSTM.

Les solides résultats supervisés ouvrent de nouvelles voies pour appliquer des modèles de segmentation morphologique à des tâches de traitement du langage en aval pour les langues Nguni. Pour les travaux futurs, les performances pourraient éventuellement être améliorées davantage grâce à un apprentissage semi-supervisé, car les modèles de séquence à séquence bénéficient généralement lorsqu'ils sont entraînés sur des jeux de données plus volumineux. Un entraînement multilingue pourrait également être étudié, en raison des similitudes entre les langues.

Les performances de tous les modèles non supervisés sont sensiblement inférieures à celles des modèles supervisés. Nous émettons l'hypothèse que des modèles sensiblement différents seront nécessaires pour progresser dans la segmentation morphologique non supervisée.

## Remerciements

Ce travail est basé sur des recherches soutenues en partie par la Fondation nationale de recherche d'Afrique du Sud (numéro de subvention: 129850) et le Centre sud-africain pour le calcul haute performance. Nous remercions Zola Mahlaza pour ses précieux commentaires, et François Meyer pour avoir établi une ligne de base supplémentaire.

## Notes

1 Le code de nos modèles est disponible sur https://github.com/DarkPr0digy/MORPH_SEGMENT

2 Les langues sotho-tswana, l’autre grand groupe linguistique sud-africain, sont écrites de manière disjunctive : les morphèmes sont généralement écrits comme des mots séparés, bien que les langues soient agglutinantes.

3 Les jeux de données sont disponibles à https://repo.sadilar.org/handle/20.500.12185/7

4 Disponible à l’adresse https://repo.sadilar.org/handle/20.500.12185/7/discover?filtertype=type&filter_relational_operator=equals&filter=Modules

5 https://github.com/TeamHG-Memex/sklearn-crfsuite

## Références

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2015. Neural machine translation by jointly learning to align and translate. In International Conference on Learning Representations.

Sonja Bosch, Laurette Pretorius, Kholisa Podile, and Axel Fleisch. 2008. Experimental fast-tracking of morphological analysers for nguni languages. In LREC 2008.

Sonja E. Bosch and Laurette Pretorius. 2017. A Computational Approach to Zulu Verb Morphology within the Context of Lexical Semantics. Lexikos, 27:152 – 182.

Ryan Cotterell, Thomas Müller, Alexander Fraser, and Hinrich Schütze. 2015. Labeled morphological segmentation with semi-Markov models. In Proceedings of the Nineteenth Conference on Computational Natural Language Learning, pages 164–174, Beijing, China. Association for Computational Linguistics.

Ryan Cotterell, Tim Vieira, and Hinrich Schütze. 2016. A joint model of orthography and morphological segmentation. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 664–669, San Diego, California. Association for Computational Linguistics.

Mathias Creutz, Teemu Hirsimäki, Mikko Kurimo, Antti Puurula, Janne Pylkkönen, Vesa Siivola, Matti Varjokallio, Ebru Arisoy, Murat Saraçlar, and Andreas Stolcke. 2007. Morph-based speech recognition and modeling of out-of-vocabulary words across languages. ACM Transactions on Speech and Language Processing (TSLP), 5(1):1–29.

Mathias Creutz and Krista Lagus. 2007. Unsupervised models for morpheme segmentation and morphology learning. ACM Trans. Speech Lang. Process., 4(1).

Roald Eiselen and Martin Puttkammer. 2014. Developing text resources for ten south African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC-2014), pages 3698–3703, Reykjavik, Iceland. European Languages Resources Association (ELRA).

Sepp Hochreiter and Jürgen Schmidhuber. 1997. Long short-term memory. Neural computation, 9(8):1735–1780.

Katharina Kann, Ryan Cotterell, and Hinrich Schütze. 2016. Neural morphological analysis: Encodingdecoding canonical segments. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 961–967, Austin, Texas. Association for Computational Linguistics.

Diederik P. Kingma and Jimmy Ba. 2017. Adam: A method for stochastic optimization. arXiv preprint 1412.6980.

John D. Lafferty, Andrew McCallum, and Fernando C. N. Pereira. 2001. Conditional random fields: Probabilistic models for segmenting and labeling sequence data. In Proceedings of the Eighteenth International Conference on Machine Learning, ICML '01, page 282–289, San Francisco, CA, USA. Morgan Kaufmann Publishers Inc.

Guillaume Lample, Miguel Ballesteros, Sandeep Subramanian, Kazuya Kawakami, and Chris Dyer. 2016. Neural architectures for named entity recognition. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 260–270, San Diego, California. Association for Computational Linguistics.

Xuezhe Ma and Eduard Hovy. 2016. End-to-end sequence labeling via bi-directional LSTM-CNNs-CRF. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1064–1074, Berlin, Germany. Association for Computational Linguistics.

Lulamile Mzamo, Albert Helberg, and Sonja Bosch. 2019a. Evaluation of combined bi-directional branching entropy language models for morphological segmentation of isixhosa. In South African Forum of Artificial Intelligence Research, pages 77–89.

Lulamile Mzamo, Albert Helberg, and Sonja Bosch. 2019b. Towards an unsupervised morphological segmenter for isixhosa. In SAUPEC/RobMech/PRASA, pages 166–170.

Teemu Ruokolainen, Oskar Kohonen, Sami Virpioja, and Mikko Kurimo. 2013. Supervised morphological segmentation in a low-resource learning setting using conditional random fields. In Proceedings of the Seventeenth Conference on Computational Natural Language Learning, pages 29–37, Sofia, Bulgaria. Association for Computational Linguistics.

Tatyana Ruzsics and Tanja Samardžić. 2017. Neural sequence-to-sequence learning of internal word structure. In Proceedings of the 21st Conference on Computational Natural Language Learning (CoNLL 2017), pages 184–194, Vancouver, Canada. Association for Computational Linguistics.

Mike Schuster and Kuldip K Paliwal. 1997. Bidirectional recurrent neural networks. IEEE transactions on Signal Processing, 45(11):2673–2681.

C. E. Shannon. 1948. A Mathematical Theory of Communication. Bell System Technical Journal, 27(3):379–423.

Yan Shao. 2017. Cross-lingual word segmentation and morpheme segmentation as sequence labelling. In The First Workshop on Multi-Language Processing in a Globalising World, pages 75–80. Dublin City University.

Sebastian Spiegler, Bruno Golénia, Ksenia Shalonova, Peter Flach, and Roger Tucker. 2008. Learning the morphology of zulu with different degrees of supervision. In 2008 IEEE Spoken Language Technology Workshop, pages 9–12. IEEE.

Sebastian Spiegler, Andrew van der Spuy, and Peter A. Flach. 2010. Ukwabelana - an open-source morphological Zulu corpus. In Proceedings of the 23rd International Conference on Computational Linguistics (Coling 2010), pages 1020–1028, Beijing, China. Coling 2010 Organizing Committee.

Ilya Sutskever, Oriol Vinyals, and Quoc V Le. 2014. Sequence to sequence learning with neural networks. In Advances in Neural Information Processing Systems, pages 3104–3112.

Elsabé Taljard and Sonja E Bosch. 2006. A comparison of approaches to word class tagging: Disjunctively vs. conjunctively written bantu languages. Nordic journal of African studies, 15(4).

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. In Advances in Neural Information Processing Systems, pages 5998–6008.

Linlin Wang, Zhu Cao, Yu Xia, and Gerard de Melo. 2016. Morphological segmentation with window lstm neural networks. In Proceedings of the Thirtieth AAAI Conference on Artificial Intelligence, AAAI'16, page 2842–2848. AAAI Press.
