> Machine translation (fr) of "Algorithm for Assisting Grammarians when Extracting Phonological Conditioning Rules for Nguni languages" by Zola Mahlaza, Langa Khumalo, https://upjournals.up.ac.za/index.php/dhasa/article/view/5013, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Algorithme pour assister les grammairiens lors de l'extraction de règles de conditionnement phonologique pour les langues nguni

Zola Mahlaza, Langa Khumalo

**Affiliations**  
Mahlaza, Zola  
Department of Computer Science, University of  
Cape Town  
  
Khumalo, Langa  
SADiLaR, North-West University  


## Résumé

Les modèles de génération de texte, la technologie de base qui sous-tend les chatbots tels que ChatGPT [1], qui sont créés pour prendre en charge les langues africaines morphologiquement complexes, nécessitent la modélisation de processus de sous-mots tels que le conditionnement phonologique. Puisque nous nous appuyons sur des règles de conditionnement phonologique explicites qui sont identifiées manuellement par les grammairiens pour déterminer dans quelle mesure de tels modèles sont capables de fonctionner pour de telles langues, il est nécessaire d'aider les grammairiens par des solutions computationnelles pour augmenter leur couverture des règles connues. À l’heure actuelle, il n’existe pas d’algorithmes permettant d’extraire les règles de tels processus et donc de permettre la création de meilleurs modèles de génération de texte. Nous présentons un nouvel algorithme pour extraire des règles de conditionnement phonologique pour les langues Nguni. Toutes les règles extraites par l'algorithme sont valides lorsque le mot d'entrée et les morphèmes associés sont jugés valides. L'algorithme a le potentiel d'améliorer la productivité des grammairiens et de permettre la création de technologies modernes de génération automatique de texte qui soutiennent et promeuvent les langues sous-dotées.

## Mots-clés

technologies linguistiques, langues à faibles ressources, extraction de données, conditionnement phonologique, génération de langage naturel

## 1 Introduction

Les déploiements dans le monde réel des technologies de génération de langage naturel (NLG) deviennent de plus en plus courants. La recherche existante a démontré le potentiel de ces technologies dans de vastes applications telles que les soins de santé (par exemple, Yang et al. (2022)) et l'éducation (par exemple, Kasneci et al. (2023)). Si de telles technologies doivent être utiles aux individus en Afrique, elles devront également prendre en charge une variété de langues à faibles ressources. Dans le cas de l’Afrique du Sud, puisque 43 % de la population parle soit isiZulu, isiXhosa, SiSwati ou isiNdebele en tant que L1 (voir Lehohla (2011)), il est raisonnable d’étendre la couverture des systèmes NLG à ces langues.

L'un des phénomènes linguistiques qui doit être capturé lors de la génération de texte valide pour les langues susmentionnées est le processus de conditionnement phonologique. Pour démontrer le processus : la forme diminutive de intaba 'montagne' est formée en ajoutant le suffixe -ana et, au cours de ce processus, la règle phonologique [2] qui convertit -b- en -tsh- est activée ; ainsi, intaba + -ana devient intatshana 'petite montagne' au lieu de intabana. Comme les langues sont sous-dotées et grammaticalement complexes, les architectures de génération automatique de texte neurales courantes auront probablement du mal à capturer les phénomènes linguistiques lors de la formation de mots individuels. Cela est impliqué par la performance des modèles neuronaux créés pour annuler le conditionnement phonologique - la segmentation canonique dans les langues Nguni (Moeng et al. (2021)). Les modèles de segmentation canonique les mieux performants de Moeng et al. (2021) ont des scores F1 d'environ 0,7 [3]. Cependant, l'analyse du code [4] montre que la performance réelle est probablement beaucoup plus faible puisque la quantification de la performance ne prend pas en compte l'ordre et la complétude des morphèmes. Par exemple, lorsqu'on donne le mot ezinjeni 'dans les chiens' et la segmentation canonique valide ez-i-nja-ini, l'implémentation considère la segmentation prédite nja-i comme valide puisque ses deux morphèmes se trouvent dans la segmentation valide (segments soulignés).

Si les règles étaient largement documentées dans ce contexte peu doté, nous pourrions rendre la base de données de règles accessible à nos modèles de génération automatique de texte, et ceux-ci n'auraient plus qu'à résoudre la tâche plus simple de décider s'il faut appliquer chaque règle lors de la combinaison d'éléments sous-lexicaux (au lieu d'identifier également ces règles). De plus, les grammairiens auraient une compréhension complète des processus et de la façon dont ils ont changé au fil du temps. Toutefois, les règles ne sont actuellement pas largement documentées parce que le processus d'identification et d'étude des règles de conditionnement phonologique prend beaucoup de temps puisqu'il est mené manuellement par les grammairiens. Il n'existe également aucun modèle ni algorithme permettant d'extraire ces règles des jeux de données existants de mots et de morphèmes canoniques qui ont été créés par des informaticiens et des grammairiens. Cela présente une barrière pour les grammairiens qui étudient les phénomènes comme un but en soi et les ingénieurs qui tentent de créer des modèles NLG.

Dans cet article, nous présentons un algorithme pour extraire les règles de conditionnement phonologique des langues nguni lorsqu'on dispose de mots et des morphèmes canoniques. Nous avons utilisé l'algorithme pour extraire 298 (isiZulu), 312 (isiXhosa), 308 (siSwati) et 279 (isiNdebele) règles uniques. Nous avons évalué l'algorithme en échantillonnant aléatoirement 50 règles pour chaque langue et LK, un grammairien, a déterminé la validité du mot d'entrée et des morphèmes canoniques, a déterminé s'ils correspondent, et si la règle extraite est valide. L'évaluation a montré que 100 % des règles sont valides lorsque le mot d'entrée et les morphèmes sont valides et correspondent pour chaque langue. Les grammairiens peuvent utiliser l'algorithme pour extraire automatiquement les règles de conditionnement phonologique. Les ingénieurs peuvent utiliser les règles extraites comme entrée pour leurs modèles neuronaux afin de déterminer dans quelle mesure les connaissances explicites les améliorent.

Le reste du document est structuré de telle sorte que la section 2 discute du travail existant, la section 3 se concentre sur la façon d'aligner les mots et les morphèmes canoniques, la section 4 se concentre sur l'extraction des règles conditionnelles phonologiques, la section 5 présente l'évaluation de l'algorithme, la section 6 présente les résultats, la section 7 discute, et la section 8 conclut.

## 2 Travaux connexes

Il existe un certain nombre de logiciels qui peuvent être utilisés pour étudier les langues africaines. Par exemple, WordSmith [5] peut être utilisé pour étudier les concordances et les formes de mots. Néanmoins, il n'existe aucun outil, modèle ou algorithme informatique permettant d'extraire les règles de conditionnement phonologique. Par conséquent, nous élargissons notre analyse des travaux existants pour nous concentrer également sur les travaux qui codifient, et non pas seulement extraient, de telles règles.

Il n’existe que trois tentatives visant à capturer directement les règles de conditionnement phonologique pour les langues Niger-Congo B. Ils extraient tous les règles de la littérature grammaticale, qui est souvent obsolète, ou les obtiennent d'un grammairien. Ces règles sont ensuite capturées à l'aide d'un langage de programmation. Par exemple, Keet & Khumalo (2016) utilisent Python pour capturer les règles de l'isiZulu, le moteur de grammaire NguniTextGeneration [6] utilise Java pour capturer les règles de l'isiZulu et de l'isiXhosa, et Byamugisha (2019) utilise également Java pour capturer les règles du Runyankore. La plus grande limitation de l'approche adoptée par ces auteurs est que leurs règles sont motivées par des cas d'utilisation (par exemple, la verbalisation ontologique ou la génération de prévisions météorologiques), proviennent de la littérature grammaticale datée, ne sont pas exhaustives et ne couvrent pas les règles non documentées.

En élargissant davantage la recherche de littérature connexe, nous constatons qu'il existe un analyseur et générateur de verbes (Pretorius et al. (2017)), des analyseurs morphologiques (Pretorius & Bosch (2009), Pretorius et al. (2009)), des segmentateurs morphologiques (par exemple, Mzamo et al. (2019), Moeng et al. (2021)), des modèles de langage (par exemple, Myoya et al. (2023)) et une grammaire Grammatical Framework (GF) [7] qui codent également les règles de conditionnement morphologique, même si ce n'est pas leur objectif principal. Plus précisément, les analyseurs morphologiques et les segmentateurs canoniques prennent un mot en entrée et produisent des morphèmes canoniques, ils doivent donc capturer les règles de conditionnement phonologique, même si cela se fait de manière implicite, pour pouvoir les inverser. Par exemple, les modèles de Moeng et al. (2021) ne peuvent générer que les morphèmes canoniques nga-i-zin-konzo lorsqu'on leur donne ngezinkonzo 'par les services' s'ils modélisent l'inversion de la règle de conditionnement phonologique a + i → e. Ces ressources ne peuvent pas non plus révéler de nouvelles règles et les limites supplémentaires à ce type de travail sont les suivantes :

Les analyseurs morphologiques reposent sur des machines à états finis basées sur des règles limitées et codées à la main;

Les segmenteurs morphologiques et les modèles de langage ne modélisent pas directement le conditionnement phonologique, mais dans le cadre d'une tâche plus vaste, de sorte qu'ils n'ont pas de module identifiable pouvant être utilisé exclusivement pour le conditionnement phonologique; et

Les règles GF de Pretorius et al. (2017) encodent directement le conditionnement phonologique, mais elles sont limitées aux verbes setswana uniquement. La grammaire de ressource isiZulu couvre les règles de conditionnement phonologique, dans le cadre de la morphosyntaxe générale, mais il est difficile de les isoler car elles ne sont pas orthogonales.

Dans l'ensemble, il est encore nécessaire de créer des algorithmes qui peuvent extraire des règles de conditionnement phonologique à partir d'ensembles de données de segmentation canoniques existants.

## 3 Alignement des mots et des morphèmes

Soit Σ l'alphabet d'une langue, Σ<sub>s</sub> l'alphabet qui inclut un caractère spécial pour séparer les morphèmes (i.e., -), et Σ<sub>sm</sub> une extension de Σ<sub>s</sub> qui inclut un symbole pour indiquer un écart dans un alignement (i.e.,?).

Compte tenu de l'alphabet, nous pouvons définir un mot comme suit:

Définition 1 (Mot) Un mot est le vecteur ligne a<sub>ij</sub> ∈ Σ 1×n de longueur n.

Par exemple, le terme isiZulu ezisetshenziswa 'qui sont utilisés' est représenté en utilisant le mot [e z i s e t s h e n z i s w a] de longueur 15. Un mot peut être divisé en parties pour former une séquence canonique de morphèmes.

Définition 2 (Séquence de morphèmes) Nous définissons une séquence canonique de morphèmes d'un mot -→w de longueur n comme le vecteur ligne aij ∈ Σ 1×m s de longueur m où m ≥ n.

Par exemple, la séquence de morphèmes canonique du terme isiZulu ezisetshenziswa 'qui sont utilisés' est le vecteur [e z i - s e - b e n z - i s - w - a] de longueur 18. Cette séquence n'est pas formée d'une manière arbitraire. Au lieu de cela, elle est formée en séparant les morphèmes linguistiques d'un mot à l'aide du symbole spécial -.

Un mot et une séquence de morphèmes peuvent être alignés, sur la base de leurs éléments correspondants, pour identifier une divergence de caractères. L'existence d'une divergence suggère que les caractères ont été introduits par une règle de conditionnement phonologique.

## Définition 3 (alignement mot/morphème)

Par exemple, un alignement possible du mot isiZulu [e z i s e t s h e n z i s w a] et la séquence de morphème canonique [e z i - s e - b e n z - i s - w - a] est la matrice suivante: [ e z i? s e? t s h? e n z? i s? w? a e z i - s e -??? b e n z - i s - w - a ] L'alignement ci-dessus est l'une des nombreuses options possibles. Nous les générons tous en créant un arbre d'alignement via Algorithme 1.

Un alignement d'un mot -→w de longueur n et de sa séquence canonique de morphèmes −→s de longueur m est la matrice a<sub>ij</sub> ∈ Σ 2×l sm où l ≥ max{m, n}.

Nous démontrons le processus de construction d'arbre de l'algorithme en utilisant le mot [u b u n t u] et la segmentation canonique [u b u - n t u], visualisé dans la Figure 1. Pour la paire d'entrée, l'algorithme construit un arbre binaire en utilisant un parcours infixe. Les caractères de l'entrée sont traités un à un, de gauche à droite (lignes 2-3), et si les caractères de tête de l'entrée sont les mêmes (ligne 4), il construit un nœud dont le parent est le nœud actuel (ligne 5) et les caractères du mot et de la séquence de morphèmes sont ajoutés au haut et au bas de la matrice d'alignement du nœud (lignes 5).

p04-01.png

Figure 1 : Arbre d'alignement partiel où chaque nœud capture les chaînes qui ont été alignées à chaque point. Les nœuds feuilles capturent tous les alignements candidats possibles. Des points de suspension sont utilisés pour illustrer les sous-arbres et les nœuds abrégés.

Algorithme <sub>1</sub> Algorithme pour construire un arbre d'alignement pour une séquence de lettres

p04-02.png

Le processus se poursuit avec l'alignement des caractères restants (lignes 6). Lorsque les caractères ne correspondent pas (lignes 7-20), nous construisons deux chemins alternatifs d'alignements où dans un chemin nous alignons la lettre du mot avec un espace (i.e.,?) (ligne 8) et dans un autre nous alignons la lettre de la séquence de morphèmes avec un espace (i.e.,?) (ligne 9). Par exemple, après avoir aligné les trois premières lettres (surlignées en bleu) dans le cas du mot [u b u n t u] et de la séquence de morphèmes [u b u - n t u], troisième nœud de la Figure 1 (de gauche à droite), le caractère initial des caractères restants [8] du mot et de la séquence de morphèmes ne correspond pas (c'est-à-dire qu'ils sont -n- et - respectivement). Nous créons ensuite deux chemins de sous-arbre. Dans un sous-arbre, nous alignons le -n- du mot avec un espace (c'est-à-dire, ?). Pour le second sous-arbre, nous alignons la lettre de séparation des morphèmes - avec un espace (i.e.,?). Ce processus se poursuit jusqu'à ce que toutes les lettres soient alignées. Nous utilisons également une heuristique simple: nous n'élargissons pas un chemin s'il existe un chemin alternatif direct avec plus de caractères alignés correspondants - calculé via getScore (lignes 10, 11, 12 et 14). Les nœuds feuilles de l'arbre construit contiendront des matrices d'alignement — deux exemples sont illustrés via les nœuds les plus à droite dans la Figure 1.

Une fois que nous avons extrait les matrices d'alignement, nous divisons ensuite chaque matrice en utilisant les frontières des morphèmes, car des changements phonologiques se produisent au niveau et autour de ces frontières.

Définition 4 (Segments de morphèmes alignés) Les segments de morphèmes pour un alignement A donné constituent l'ensemble ordonné, noté B, des matrices obtenues en divisant la matrice d'alignement aux points où se trouvent des séparateurs de morphèmes. L'ensemble satisfait les conditions suivantes :

p05-01.png

Certains des intervalles de morphèmes présentent des lacunes dans une ou les deux lignes (c'est-à-dire qu'ils comportent le symbole ?) tandis que d'autres n'en présentent pas. Lorsqu'il y a des lacunes dans une plage, cela indique qu'il est probable qu'il y ait eu un changement de caractères en raison du conditionnement phonologique et que ces plages peuvent être utilisées pour extraire les règles de conditionnement phonologique.

Le processus d'extraction de segments est trivial car il suffit d'identifier les positions où les symboles ? et - sont alignés puis divisent la matrice. Par exemple, l'ensemble des segments de morphèmes alignés pour la matrice d'alignement exemple listée sous la Définition 3 contient les éléments suivants, dans l'ordre dans lequel ils sont listés (de gauche à droite, de haut en bas) : m = [ e z i e z i ], m<sub>2</sub> = [ s e s e ], m3 = [ t s h ? e n z ? ? ? b e n z ], m<sub>4</sub> = [ i s i s ], m<sub>5</sub> = [ w w ], m<sub>6</sub> = [ a a ]

Nous nous concentrons maintenant sur la définition de ces règles et sur la manière de les extraire à partir de segments.

## 4 Récupération des règles de conditionnement phonologique

Nous utilisons un segment de morphème aligné pour définir formellement une règle de conditionnement phonologique. Pour une matrice d'alignement, considérons l'ensemble ordonné de tous ses segments de morphèmes alignés {S<sub>i</sub>, . . . , S<sub>k</sub>} où chaque S = a<sub>ij</sub> ∈ Σ n×m sm satisfait les deux conditions suivantes :

p05-02.png

Autrement dit, nous filtrons les segments de telle sorte qu'il ne nous reste que ceux qui ont au moins un ? symbole et une lettre sur la première ou la deuxième ligne de la matrice. Par exemple, dans le cas des segments de notre exemple en cours, nous voyons que m<sub>3</sub> = [ t s h ? e n z ? ? ? b e n z ] est le seul segment avec au moins un ? symbole et au moins une lettre. Nous pouvons ensuite concaténer ces intervalles, tout en maintenant l'ordre dans lequel ils apparaissent dans la matrice d'alignement, pour obtenir la nouvelle matrice M = [m m<sub>2</sub>... m<sub>k</sub>] et utiliser la matrice pour définir une règle de conditionnement phonologique.

p05-03.png

Figure 2 : Visualisation des indices horizontaux (horiz.) de la matrice M de l'exemple en cours

Avant de définir ces règles, nous introduisons d'abord une manière pratique d'indexer la matrice M. Soit I = {µ(0) ≡ 0, µ(1),..., µ(n)} l'ensemble avec la première position horizontale de la matrice (i.e., µ(0), sa valeur est fixée à 0 par définition) et le reste des positions horizontales de la matrice où les valeurs supérieures et inférieures sont toutes deux des lettres (i.e., tµ(i), bµ(i) ∈ Σ pour i ∈ [1 : n]). Nous utilisons le symbole µ lorsque nous désignons ces positions puisqu'elles sont relatives à la matrice M et non à la matrice d'alignement de la Définition 3. Par exemple, puisque M = m<sub>3</sub> dans notre exemple courant, nous pouvons déduire — comme illustré dans la Figure 2 — que I = {0, 4, 5, 6}.

Définition 5 (Règle de conditionnement phonologique) Pour tout indice consécutif i et j de I, la sous-matrice i tα(i)<sub>... t</sub>α(j)−1 b... b de M est une règle de conditionnement phonologique α(i) α(j)−1 si les conditions suivantes sont remplies :

2. Au moins deux caractères de la ligne du bas de la matrice sont des lettres de l'alphabet Σ

Sinon, [ tα(i)... tα(j)−1<sub>,t</sub>α(j) bα(i)... bα(j)−1,bα(j) ] est un conditionnement phonologique s'il remplit les deux conditions.

Nous illustrons une règle de conditionnement phonologique en utilisant le mot [e z i s e t s h e n z i s w a] de notre exemple en cours et la séquence de morphèmes associée [e z i - s e - b e n z - i s - w - a]. Comme introduit dans le paragraphe précédent, I = {0, 4, 5, 6} pour la paire et en considérant les deux premiers éléments de I (c'est-à-dire i = 0 et j = 4), alors [ tα(i) ... tα(j)−1 bα(i) ... bα(j)−1 ] = [ t0 ... t3 b0 ... b<sub>3</sub> ] = [ t s h ? ? ? ? b ]. Cette matrice satisfait la première règle de la Définition 5 mais pas la deuxième règle. D'autre part, [ tα(i)... tα(j)−1<sub>t</sub>α(j) bα(i)... bα(j)−1 bα(j) ] = [ t0... t3 t4 b0... b<sub>3</sub> t4 ] = [ t s h? e??? b e ] et la sous-matrice satisfait les deux conditions ; c'est donc une règle de conditionnement phonologique. Cette sous-matrice capture un cas particulier du processus appelé palatalisation qui est responsable de la transformation de /b/ en /tsh/ (c'est-à-dire b + e → tshe dans ce cas). En utilisant la définition ci-dessus, nous avons développé l'Algorithme 2 pour extraire les règles de conditionnement phonologique.

L'algorithme attend un mot et une séquence de morphème canonique (ligne 1) et récupère les alignements via getAlignments (ligne 3) - une méthode définie dans Algorithme 3. L'algorithme récupère tous les nœuds feuilles, à partir de l'arbre d'alignement construit via l'Algorithme 1, qui ont le plus de lettres alignées correspondantes. En utilisant la Figure 1 pour démontrer, si les deux nœuds feuilles visualisés (nœuds les plus à droite) étaient les seuls dans l'arbre alors le nœud supérieur serait choisi puisqu'il a 6 lettres correspondantes tandis que le nœud inférieur a 4. L'algorithme 2 récupère ensuite les segments pour chaque alignement en utilisant la procédure décrite sous la Définition 4 et filtre les segments pour sélectionner ceux qui en contiennent au moins un ? symbole et au moins une lettre — cela est désigné par getSpans dans l'algorithme (ligne 5). Les intervalles sont concaténés pour former une matrice M (ligne 6-9). Une fois la matrice M créée, l'algorithme itère ensuite sur le début de l'index et les indices de la matrice où il y a des lettres (lignes 10-15) et extrait les règles phonologiques en vérifiant si chaque sous-matrice satisfait aux conditions des Définitions 5 (lignes 12-13, 14-15).

## Nécessite: w, m

Algorithme 2 Algorithme d'extraction des règles de conditionnement phonologique d'un mot et de sa décomposition morphologique

p06-01.png

La mise en œuvre de l'algorithme et les données supplémentaires sont disponibles à l'adresse https://zenodo.org/records/10060974.

## 5 Évaluation

Nous avons téléchargé et combiné les données de segmentation des morphèmes canoniques SADiLaRII [9] pour les langues Nguni et les données de segmentation des morphèmes étiquetées du corpus Ukwabelana (Spiegler et al. (2010)). Nous avons pré-traité les données de plusieurs manières. Par exemple, nous avons supprimé les entrées où le mot est uniquement un signe de ponctuation (par exemple, un point), un mot étranger (par exemple, le mot anglais "Inductive"), et les entrées où le nombre de chaque lettre est le même entre le mot et sa segmentation canonique correspondante (par exemple, ababeke et a-ba-bek-e) [10]. Nous avons également généré plusieurs variations pour les segments de morphème qui utilisent des parenthèses pour désigner les segments optionnels. Par exemple, le mot iimpendulo 'réponses' a la segmentation canonique i-(z)im-pendulo dans le jeu de données. Pour cette paire, nous avons supprimé l'utilisation de parenthèses en générant les deux paires suivantes : (iimpendulo, i-zim-pendulo) et (iimpendulo, i-im-pendulo). Les données prétraitées ont été transmises à l'algorithme pour extraire 298 (isiZulu), 312 (isiXhosa), 308 (siSwati) et 279 (isiNdebele) règles de conditionnement phonologique uniques. Nous avons échantillonné et empaqueté 50 règles de conditionnement phonologique, ainsi que le mot et la segmentation en morphèmes associés, pour chaque langue. Après approbation par le comité d'éthique, les données ont été évaluées par un grammairien et on lui a posé les questions suivantes pour chaque combinaison :

Algorithme 3 Algorithme pour récupérer tous les alignements possibles pour un mot et une séquence de morphèmes canoniques

p07-01.png

1. Le mot est-il valide?

2. La segmentation morphologique est-elle valide?

3. La segmentation morphologique correspond-elle au mot?

4. La règle de conditionnement phonologique est-elle valable ?

Nous avons ensuite calculé le pourcentage de mots, de morphèmes et de règles jugés (in)valides. Dans le cas où il y a des règles invalides, nous avons déterminé si cela est dû à l'exactitude du mot / segmentation ou à une autre raison.

## 6 Résultats

Les résultats de l'évaluation par les experts sont présentés à la figure 3-6. Les arbres de décision correspondent aux questions auxquelles le grammairien doit répondre. Pour la première cellule/racine, nous avons 50 mots pour lesquels le grammairien a spécifié Oui/Non/Incertain à la question Est-ce que le mot est valide?. La visualisation suit le même processus pour la justesse de la segmentation morphologique, la correspondance entre les mots et la segmentation des morphèmes, et la justesse de la règle. Nous suivons le chemin le plus haut de la figure 4 pour démontrer comment interpréter la visualisation ; le chemin montre que le grammairien a évalué 50 mots et spécifié que 2 d'entre eux sont invalides. Pour ces 2 mots, toutes leurs segmentations morphologiques correspondantes sont invalides et les mots ne correspondent pas aux segmentations. Enfin, chaque règle associée à chaque segmentation et à chaque paire de mots est jugée invalide.

Pour les 50 règles évaluées, 48% (isiZulu), 54% (siSwati), 92% (isiXhosa) et 40% (isiNdebele) des règles ont été jugées correctes. Cependant, 100 % des règles sont correctes si le mot et les morphèmes sont corrects et qu'ils correspondent – pour toutes les langues.

p08-01.png

Figure 3 : Résultats pour l'isiZulu. Les cellules vertes et rouges désignent les règles valides et invalides (Y=Oui, N=Non, Morph Seg = segmentation morphologique).

p08-02.png

Figure 4 : résultats en siSwati. Les cellules vertes et rouges désignent les règles valides et invalides (Y=Oui, N=Non, Morph Seg = segmentation morphologique).

## 7 Discussion

Les résultats indiquent que l'algorithme extrait des règles de conditionnement phonologique valides basées sur la validité de l'entrée. En isiZulu, il échoue uniquement lorsque l'entrée est incorrecte. Par exemple, lorsque l'entrée est le couple mot et morphème (soku-1, sa/u/ku/1). Le mot soku-1 est jugé invalide car il s'agit d'une abréviation de sokuqala 'le premier'. En siSwati, il échoue lorsque la segmentation du morphème est invalide. Par exemple, la segmentation du mot nebesilisa 'de la souche masculine' est na/be/si/lisa selon l'ensemble de données même si la segmentation correcte est ne/be/isi/lisa. En outre, la segmentation des morphèmes de tenkinga 'problèmes' est ta/in/inkinga dans le jeu de données au lieu de ta/itiN/nkinga correct [11] d'où la règle jugée invalide. En isiXhosa, les règles sont uniquement invalides lorsque la segmentation des morphèmes est invalide. Par exemple, la segmentation morphologique du mot kokuba dans le jeu de données est donnée en kwa/ukuba au lieu de la segmentation correcte ko/ku/ba. En isiNdebele, il échoue également uniquement lorsque la segmentation morphologique est invalide. Par exemple, pour le mot komsebenzi 'du travail', le jeu de données a la segmentation kwa/u/mu/sebenzi au lieu de ka/umu/sebenz/i. Dans l'ensemble, cela démontre qu'il est nécessaire de nettoyer les ensembles de données de segmentation des morphèmes existants afin d'extraire des règles de conditionnement phonologique valides.

p08-03.png

Figure 5 : Résultats en isiXhosa. Les cellules vertes et rouges désignent les règles valides et invalides (Y=Oui, N=Non, Morph Seg = Segmentation morphologique).

p08-04.png

Figure 6 : Résultats pour l'IsiNdebele. Les cellules vertes et rouges désignent les règles valides et invalides (Y=Oui, N=Non, Morph Seg = segmentation morphologique).

## 8 Conclusion

Nous avons créé le premier algorithme pour extraire des règles de conditionnement phonologique à partir de données. L'évaluation des règles uniques extraites par l'algorithme montre que toutes les règles extraites sont correctes lorsque l'entrée est valide. Nous n'envisageons aucun impact sociétal négatif causé par l'algorithme.

Les travaux futurs incluent l'utilisation de la programmation dynamique pour accélérer l'extraction des règles, l'étude de l'efficacité des modèles neuronaux qui opèrent au niveau sous-mot et ont accès aux règles de conditionnement phonologique extraites pour générer du texte, la création d'un module de classement mot/segmentation qui peut être utilisé pour filtrer les entrées invalides.

## Notes

[1] https://openai.com/blog/chatgpt. Consulté le : 26 juillet 2023

[2] Le processus de conversion du -b- en -tsh- dans ce contexte est appelé palatalisation.

[3] La gamme du score est de 0 à 1 où le score le plus élevé possible est 1.

[4] https://github.com/DarkPr0digy/MORPH_SEGMENT. Consulté: 24 juillet 2023

[5] https://lexically.net/wordsmith/.Access d'accès : 26 juillet 2023

[6] https://github.com/AdeebNqo/NguniTextGeneration. Access date: 26 July 2023

[7] https://github.com/GrammaticalFramework/gf-rgl/tree/master/src/zulu

[8] Les lettres déjà traitées sont en bleu et celles non traitées sont en noir et en gras.

[9] https://repo.sadilar.org/handle/20.500.12185/546. Date d'accès : 26 juillet 2023

[10] Cela est fait pour éliminer les mots qui sont très peu susceptibles de ne pas avoir de conditionnement phonologique

[11] Ici, le N désigne la nasale qui peut prendre la forme -n- ou -m-.

## Notes

1 Pour chaque position horizontale, les valeurs en haut et en bas ne peuvent pas être toutes deux égales à ?.

## Références

Byamugisha, J. (2019), Ontology verbalization in agglutinating Bantu languages: a study of Runyankore and its generalizability, PhD thesis, Department of Computer Science, University of Cape Town, South Africa.

Kasneci, E., Sessler, K., Küchemann, S., Bannert, M., Dementieva, D., Fischer, F., Gasser, U., Groh, G., Günnemann, S., Hüllermeier, E., Krusche, S., Kutyniok, G., Michaeli, T., Nerdel, C., Pfeffer, J., Poquet, O., Sailer, M., Schmidt, A., Seidel, T., Stadler, M., Weller, J., Kuhn, J. & Kasneci, G. (2023), 'Chatgpt for good? on opportunities and challenges of large language models for education', Learning and Individual Differences 103, 102274.

Keet, C. M. & Khumalo, L. (2016), On the verbalization patterns of part-whole relations in isiZulu, in A.

Isard, V. Rieser & D. Gkatzia, eds, 'INLG 2016 - Proceedings of the Ninth International Natural Language Generation Conference, September 5-8, 2016, Edinburgh, UK', The Association for Computer Linguistics, pp. 174–183.

Lehohla, P. (2011), Census 2011: Census in brief, Technical Report 03-01-41, Statistics South Africa. Accessed: 22-June-2022.

Moeng, T., Reay, S., Daniels, A. & Buys, J. (2021), Canonical and surface morphological segmentation for Nguni languages, in E.

Jembere, A. J. Gerber, S. Viriri & A. W. Pillay, eds, 'Artificial Intelligence Research - Second Southern African Conference, SACAIR 2021, Durban, South Africa, December 6-10, 2021, Proceedings', Vol. 1551 of Communications in Computer and Information Science, Springer, pp. 125–139.

Myoya, R. L., Banda, F., Marivate, V. & Modupe, A. (2023), Fine-tuning multilingual pretrained African language models, in '4th Workshop on African Natural Language Processing'.

Mzamo, L., Helberg, A. & Bosch, S. (2019), Towards an unsupervised morphological segmenter for isiXhosa, in '2019 Southern African Universities Power Engineering Conference/Robotics and Mechatronics/Pattern Recognition Association of South Africa (SAUPEC/RobMech/PRASA)', IEEE, pp. 166–170.

Pretorius, L. & Bosch, S. E. (2009), Finite state morphology of the Nguni language cluster: Modelling and implementation issues, in A.

Yli-Jyrä, A. Kornai, J. Sakarovitch & B. W. Watson, eds, 'Finite-State Methods and Natural Language Processing, 8th International Workshop, FSMNLP 2009, Pretoria, South Africa, July 21-24, 2009, Revised Selected Papers', Vol. 6062 of Lecture Notes in Computer Science, Springer, pp. 123–130.

Pretorius, L., Marais, L. & Berg, A. (2017), 'A GF miniature resource grammar for Tswana: modelling the proper verb', Lang. Resour. Evaluation 51(1), 159–189.

Pretorius, L., Viljoen, B., Pretorius, R. & Berg, A. (2009), A finite state approach to Setswana verb morphology, in A.

Yli-Jyrä, A. Kornai, J. Sakarovitch & B. W. Watson, eds, 'Finite-State Methods and Natural Language Processing, 8th International Workshop, FSMNLP 2009, Pretoria, South Africa, July 21-24, 2009, Revised Selected Papers', Vol. 6062 of Lecture Notes in Computer Science, Springer, pp. 131–138.

Spiegler, S., van der Spuy, A. & Flach, P. A. (2010), Ukwabelana - an open-source morphological Zulu corpus, in C. Huang & D. Jurafsky, eds, 'COLING 2010, 23rd International Conference on Computational Linguistics, Proceedings of the Conference, 23-27 August 2010, Beijing, China', Tsinghua University Press, pp. 1020–1028.

Yang, X., Chen, A., PourNejatian, N., Shin, H. C., Smith, K. E., Parisien, C., Compas, C., Martin, C., Costa, A. B., Flores, M. G.,

Zhang, Y., Magoc, T., Harle, C. A., Lipori, G., Mitchell, D. A., Hogan, W. R., Shenkman, E. A., Bian, J. & Wu, Y. (2022), 'A large language model for electronic health records', npj Digital Medicine 5(1), 194. URL: https://doi.org/10.1038/s41746-022-00742-2
