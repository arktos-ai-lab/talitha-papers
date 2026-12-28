> Machine translation (fr) of "Finding topic boundaries in literary text" by Nuette Heyns, Menno van Zaanen, https://upjournals.up.ac.za/index.php/dhasa/article/view/3863, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Trouver des frontières de sujet dans le texte littéraire

Nuette Heyns, Menno van Zaanen

**Affiliations**  
Heyns, Nuette  
North-West University, South Africa  
  
van Zaanen, Menno  
South African Centre for Digital Language Resources, South Africa  


## Résumé

Lorsque nous effectuons une analyse de lecture à distance de grandes quantités de textes littéraires, nous aimerions être en mesure d'identifier automatiquement la structure de haut niveau ou les lignes d'histoire de ces textes. Les lignes de l'histoire ne sont pas toujours linéaires, mais contiennent des transitions, telles que des flashbacks ou des changements de décor. Tout en travaillant vers notre objectif d'identifier les lignes d'histoire dans le texte, nous commençons d'abord par identifier les transitions de sujet. Nous proposons un système qui vise à identifier une frontière décrivant une transition de sujet dans le texte. Tout d'abord, nous divisons le texte en courts extraits. Ensuite, des sujets sont attribués à chacun des extraits en utilisant LDA, une approche de modélisation thématique. Sur la base de cette séquence de sujets LDA, les frontières de transition potentielles entre les extraits sont identifiées. Les transitions potentielles se produisent entre les extraits avec la plus petite intersection des sujets LDA qui se produisent de part et d'autre de la transition potentielle. Si plusieurs transitions potentielles sont disponibles, le système en sélectionne une au hasard. Pour évaluer ce système, nous l'appliquons à la concaténation de deux textes de telle sorte que la frontière réelle est connue. Nous fournissons les résultats de ce système par rapport à une référence aléatoire et à un système oracle qui sélectionne toujours la meilleure transition lorsqu'il y a plus d'une transition possible disponible. Le système surpasse constamment la ligne de base. Les travaux futurs seront axés sur l'extension de ce système pour permettre l'identification de transitions multiples.

## Mots-clés

modélisation thématique, LDA, identification de frontières

## 1 Introduction

Avec la disponibilité d'énormes quantités de textes, une analyse littéraire approfondie de tous les textes à l'aide d'approches manuelles de lecture rapprochée est infaisable. Des approches de lecture à distance (Moretti 2013) qui s'appuient sur l'analyse automatique des textes devraient être envisagées à la place. L'idée de la lecture à distance est que l'ordinateur peut effectuer des analyses à grande échelle et objectives des textes, en contraste avec les analyses manuelles plus chronophages et subjectives. (Cependant, on suppose généralement que les approches de lecture rapprochée peuvent fournir une analyse plus fine par rapport aux approches de lecture distante.)

Un type d'analyse littéraire traite de l'identification des lignes narratives, que l'on peut trouver, par exemple, dans les textes littéraires. Le théoricien structuraliste Gérard Genette distingue quatre niveaux importants d'un texte littéraire : l'ordre, la durée, la fréquence et le mode (Genette et al. 1980). Nous nous concentrons sur le premier niveau, l'ordre, où la séquence des événements est considérée en relation avec l'ordre de la narration. De nombreux textes littéraires ne suivent pas une ligne d'histoire linéaire, mais appliquent des techniques littéraires telles que l'utilisation de différentes perspectives, différents lieux ou variations dans la ligne de temps (par exemple, flashbacks ou flashforwards). En particulier, nous nous intéressons aux transitions qui se produisent dans les lignes narratives tout au long d'un texte littéraire. Cela permet des comparaisons de haut niveau, par exemple, des styles d'écriture de différents auteurs ou des différences structurelles dans les textes de différents genres.

Les transitions dans la ligne narrative peuvent être considérées comme des frontières, séparant le texte en parties ayant des propriétés différentes. La manière dont ces parties diffèrent dépend du type de transition, mais comme le texte avant la transition et celui après seront différents sur un ou plusieurs aspects, nous pouvons supposer que de telles transitions peuvent être identifiées automatiquement en se basant sur les différences entre les propriétés de la partie du texte avant et après la transition.

Dans cet article, nous proposons une méthode qui vise à identifier automatiquement une transition de sujet dans un texte. Cette méthode suppose que les transitions peuvent être identifiées en considérant les changements qui peuvent être décrits par des sujets (tels qu'identifiés à l'aide du modèle de sujets Latent Dirichlet Allocation, ou LDA (Blei et al. 2003a)). En particulier, nous subdivisons le texte en plus petits extraits et appliquons LDA à ces extraits pour déterminer leurs sujets. La méthode analyse ensuite la séquence des sujets LDA pour identifier les transitions potentielles entre les extraits. Ces transitions potentielles se produisent à toutes les positions où l'intersection des ensembles de sujets LDA qui se produisent avant et les sujets LDA qui se produisent après la transition potentielle est la plus petite. En d'autres termes, le système trouve des limites telles que les sujets qui se produisent "à gauche" de la limite sont au maximum différents des sujets qui se produisent "à droite" de la limite. Il s'agit de positions où le texte avant et après la transition est différent sur la base des sujets LDA.

Pour évaluer la méthode, nous construisons un texte en concaténant deux textes différents, de sorte que la position de la transition réelle soit connue. Nous appliquons ensuite notre méthode, qui propose l'emplacement d'une transition. La transition proposée est ensuite comparée à la transition réelle. Pour mesurer dans quelle mesure la transition proposée s'adapte à la transition réelle, la racine de l'erreur quadratique moyenne (RMSE) est calculée, ce qui prend en compte la distance. Des valeurs inférieures pour RMSE sont meilleures. Ce système est évalué par rapport à une baseline (qui n'utilise pas le modèle LDA) et un système oracle (qui sélectionne toujours la meilleure transition possible, contrairement au système proposé qui fait une sélection parmi toutes les transitions possibles au hasard).

Le système de modélisation thématique LDA possède un paramètre qui indique combien de sujets LDA peut attribuer aux extraits. Comme le système s'appuie sur les différences entre les sujets des deux côtés de la transition potentielle, nous pouvons nous attendre à ce que le nombre de sujets LDA ait une influence sur la performance du système d'identification de la transition. En fait, afin d'appliquer le système aux extraits du texte, nous devons définir le nombre de sujets LDA à l'avance, il est donc utile d'en savoir plus sur l'influence du nombre de sujets LDA sur les performances du système pour faire un choix éclairé lors de l'application du système à un nouveau texte.

Dans cet article, nous nous concentrerons sur les questions de recherche suivantes.

1. Un système qui identifie une transition dans un texte en se basant sur les sujets LDA de fragments peut-il surpasser une référence aléatoire?

2. Quelle est l'influence de la sélection aléatoire des limites possibles sur les performances du système fondé sur le LDA ?

3. Quelle est l'influence du nombre de sujets LDA sur la performance du système basé sur LDA ?

Pour répondre à la première question, nous appliquerons le système et la référence aléatoire à un texte avec une transition connue et comparerons les résultats. Pour la deuxième question, nous comparons les résultats du système à ceux d'un système oracle, qui sélectionne toujours la meilleure des limites possibles. Nous faisons également fonctionner le système avec plusieurs valeurs pour le nombre de sujets LDA et évaluons leurs performances pour mieux comprendre comment répondre à la troisième question.

## 2 Contexte

Le système proposé dans cet article dépend fortement de la performance de LDA. Heureusement, il y a déjà eu des recherches sur la performance de LDA dans différents contextes. En particulier, la longueur des documents donnés à LDA a une influence directe sur la performance de LDA. Nous allons d'abord examiner cette recherche. Ensuite, nous discutons brièvement des différentes façons d'évaluer la performance de LDA, en nous concentrant principalement sur les limites de l'évaluation directe de LDA.

En ce qui concerne l'identification automatique des transitions dans le texte littéraire, malheureusement, à notre connaissance, il n'y a pas beaucoup de recherches antérieures. Aurnhammer et al. (2019) ont effectué une comparaison entre une approche de lecture approfondie, qui reposait sur des publications Reddit annotées manuellement, et une approche de lecture à distance qui reposait sur l'identification de sujets à l'aide de LDA. Ici, les textes étaient déjà séparés (puisqu'il s'agissait de publications individuelles), mais ce travail a montré qu'il existe une relation entre les textes annotés manuellement et les textes LDA. De manière similaire, par exemple, Huang & Huant (2013) et Zhou et al. (2016) ont généré des lignes narratives à partir d'une collection d'articles de presse. Gupta et al. (2009) avaient pour objectif de visualiser des lignes narratives (à partir de données vidéo), mais reposaient sur des données faiblement étiquetées.

## 2.1 Longueur des documents LDA

Sbalchiero & Eder (2020) se sont concentrés sur le processus d'ajustement du modèle de modélisation thématique lorsqu'il est appliqué à des textes longs. Dans leur étude, ils ont examiné les performances de LDA sur des textes littéraires en divisant le texte en utilisant six tailles d'échantillons différentes (500, 1000, 5000, 10000, 20000, et 50000). Sur cette base, ils ont constaté qu'il existe une relation entre la longueur des morceaux de texte et le nombre de sujets. Intuitivement, un morceau de texte extrêmement court et un grand nombre de sujets fourniront de nombreux sujets très spécifiques, ce qui entraînera un ajustement excessif du modèle. Inversement, un bloc de texte extrêmement grand combiné à trop peu de sujets entraînera des sujets très larges et généraux, ce qui entraînera une sous-adaptation du modèle. Sbalchiero & Eder (2020) affirment que, étant donné un corpus, le nombre optimal de sujets est inversement proportionnel à la longueur des morceaux de texte. Par conséquent, plus la taille du morceau de texte est grande, plus le nombre optimal de sujets sera faible. Cependant, ils mentionnent également que les cas extrêmes où il y a trop de sujets combinés avec un très court morceau d'échantillon entraîneront une suradaptation du modèle et trop peu de sujets combinés avec un morceau de texte extrêmement long entraîneront une sous-adaptation du modèle. À partir de cette déclaration, nous pouvons déduire que le nombre optimal de sujets par rapport à la taille du morceau de texte doit être en équilibre. Sbalchiero & Eder (2020) concluent que le meilleur nombre de sujets pour différentes tailles d'échantillons doit être évalué à l'aide, par exemple, de la méthode du coude suggérée par Kodinariya & Makwana (2013).

Selon Sbalchiero & Eder (2020), des études antérieures ont déjà démontré que LDA fonctionne bien lorsqu'il est appliqué à des textes courts, mais il manque de preuves empiriques pour montrer que LDA fonctionne également bien sur des textes plus longs. Syed & Spruit (2017) soutiennent que les textes plus longs sont moins affectés par le bruit dans les distributions sujet-mot, ce qui donne des sujets plus cohérents. Cependant, peu de recherches ont été faites sur ce sujet.

Jockers & Mimno (2013) indiquent que la taille idéale des échantillons de textes doit être suffisamment grande pour permettre la mesure adéquate des cooccurrences de mots, mais suffisamment petite pour qu'il soit raisonnable de supposer qu'elle contient un petit nombre de thèmes. Ils ont constaté que l'application de LDA à des textes complets donne généralement des sujets vagues. Cependant, la division des textes en échantillons d'environ 1 000 mots, avec une interruption à la limite de la phrase la plus proche, donne des sujets plus interprétables. Des études comme Syed & Spruit (2017), Blei et al. (2003b) et d'autres suggèrent l'utilisation des résumés comme taille appropriée des échantillons de textes.

## 2.2 Évaluation de LDA

Les modèles LDA peuvent être évalués en utilisant des méthodes extrinsèques ou intrinsèques. Les méthodes d'évaluation extrinsèque mesurent la performance des modèles LDA sur une tâche secondaire, telle que la classification de documents ou la recherche d'information (Wallach et al. 2009). Les méthodes intrinsèques comprennent des mesures qui aident à distinguer entre les sujets qui sont sémantiquement interprétables et les sujets qui sont des artefacts de l'inférence statistique. Habituellement, une méthode intrinsèque repose sur l’estimation de la probabilité d’un ensemble de données non observé, étant donné le modèle entraîné (Wallach et coll., 2009). Les méthodes intrinsèques populaires sont les mesures de log-vraisemblance et de perplexité, ainsi que la cohérence thématique.

L'approche de log-vraisemblance mesure dans quelle mesure un modèle LDA correspond aux données. La probabilité d’un ensemble de données retenu, non utilisé pendant l’entraînement, peut être estimée de plusieurs façons, telles que les méthodes d’échantillonnage d’importance, la moyenne harmonique, l’échantillonnage d’importance recuit, un estimateur de style Chib ou un algorithme d’évaluation de gauche à droite (Wallach et al., 2009). La perplexité peut également être utilisée pour mesurer la qualité du modèle LDA. La perplexité décrit la capacité d'un modèle LDA à prédire un sujet pour un échantillon en calculant la log-vraisemblance normalisée d'un ensemble de test mis de côté. Un modèle sera considéré comme bon lorsqu'il a une log-vraisemblance élevée et, par conséquent, un score de perplexité faible. Chang et al. (2009) ont cependant montré que les scores de log-vraisemblance et de perplexité ont une mauvaise corrélation avec le jugement humain et sont parfois même légèrement anti-corrélés.

Une autre approche traite des principaux mots trouvés dans un sujet. Pour chaque mot, une représentation vectorielle peut être créée en fonction des occurrences dans de grandes quantités de textes. Sur la base de ces vecteurs, les sujets LDA peuvent être évalués en mesurant la distance cosinus entre les mots qui décrivent le sujet. Si les mots du même sujet sont plus proches les uns des autres, la cohérence est considérée comme élevée. L'idée sous-jacente derrière la cohérence des sujets est l'hypothèse distributionnelle de la linguistique. L'hypothèse distributive affirme que les mots ayant un sens similaire ont tendance à apparaître dans des contextes similaires (Harris 1954).

Notez que, idéalement, des classements de sujets établis par des humains devraient être disponibles, afin de comparer les scores de cohérence des sujets LDA à ces classements de sujets établis par des humains. Malheureusement, dans la plupart des cas, les sujets identifiés par des humains ne sont pas disponibles et les chercheurs doivent se fier à un score de cohérence calculé automatiquement seul.

## 3 Méthodologie

## 3.1 Systèmes

Le système d'identification de transitions que nous proposons dans cet article est constitué de quatre étapes. Tout d'abord, il prend le texte d'entrée T et le subdivise en n fragments: S = 〈s1,..., s<sub>n</sub>〉, où T = s1⊕s2⊕· · ·⊕s<sub>n</sub> avec ⊕ l'opérateur de concaténation. Deuxièmement, cette séquence d'extraits (S) est fournie au système LDA, qui fournit essentiellement une application (fonction) LDA, ce qui donne lieu à une séquence de sujets LDA : LDA(S) = 〈LDA(s1), LDA(s<sub>2</sub>), . . . , LDA(s<sub>n</sub>)〉. Troisièmement, les transitions potentielles sont identifiées. Chaque position entre deux fragments, (s<sub>x</sub>, s<sub>x+1</sub>) dans la séquence (avec x = 1... n −1) est considérée. Pour chacune de ces positions, la taille de l'intersection de l'ensemble des sujets LDA avant cette position et l'ensemble des sujets LDA après la position est calculée. La valeur minimale de toutes ces intersections indique la meilleure transition potentielle et il peut y avoir plusieurs positions qui ont les mêmes tailles d'intersection minimales : arg min n x=1 | ⋃x i=1 LDA(si) ∩ ⋃n j=x+1 LDA(s<sub>j</sub>)|. Enfin, le système sélectionne l'une des transitions potentielles.

Si plusieurs transitions potentielles existent, il en sélectionne une au hasard.

Le système d'identification de transition est comparé à deux autres systèmes: un système de base et un système oracle. Le système de base n'utilise aucune information LDA, mais sélectionne une transition au hasard parmi toutes les positions possibles entre les fragments. Ce système sert de limite inférieure. En revanche, le système oracle suit le système d'identification de transition régulier avec une différence : lorsqu'il identifie plusieurs transitions potentielles, ce système sélectionne la meilleure de ces transitions potentielles. En d'autres termes, il utilise des informations sur l'endroit où la transition réelle peut être trouvée. Cette méthode sert de limite supérieure.

## 3.2 Données

Afin d'évaluer correctement les performances du système, nous devons appliquer le système à un texte dans lequel la transition est connue. Pour cela, nous créons un texte en concaténant deux textes sources dont nous savons qu’ils traitent de sujets différents. Ici, nous avons utilisé deux livres comme textes sources : Utilitarianism (Mill 1861) et Hide and Seek (Collins 1861). Un prétraitement simple est appliqué à ces textes : les mots vides sont supprimés à l'aide de NLTK[1], car ces mots apparaissent si fréquemment qu'ils n'aident pas à identifier les sujets LDA des extraits (mais ils ont un impact sur la taille des extraits). De plus, le texte est mis en minuscules, lemmatisé, et la ponctuation est supprimée en utilisant spaCy[2].

De ces deux livres, nous avons sélectionné les 25 premiers extraits de 500 mots chacun, résultant en une liste de 50 extraits au total avec la transition connue après 25 extraits. Le tableau 1 montre un échantillon des deux textes sources.

## 3.3 Paramètres expérimentaux

Comme mentionné précédemment, le système d'identification de transition s'appuie sur LDA pour identifier les sujets pour chacun des extraits. LDA possède un paramètre qui fixe le nombre de sujets que LDA peut attribuer aux extraits. Comme il s'agit d'un paramètre assigné manuellement, nous pouvons faire varier ce paramètre dans les expériences. Dans les expériences décrites dans cet article, nous avons fait varier le nombre de sujets LDA de deux à 30 par étapes de deux. Pour chacun des nombres de sujets LDA, le système est exécuté 100 fois (car LDA peut conduire à des résultats légèrement différents en raison d'un facteur aléatoire). Nous fournissons les résultats de la médiane, de la moyenne et de l'écart-type pour chacun de ces réglages.

Tableau 1 : Échantillon tiré de chacun des deux textes sources.

p05-01.png

## 3.4 Évaluation

Pour mesurer la performance des différents systèmes, nous devons choisir une métrique d'évaluation. Nous sommes intéressés à trouver une transition qui est aussi proche que possible de la transition réelle (la transition réelle est connue car nous avons essentiellement créé un texte en concaténant deux textes différents). En d'autres termes, nous souhaitons avoir une métrique d'évaluation qui prend en compte la distance entre la transition proposée et la transition réelle. Pour cela, nous utilisons la racine de l'erreur quadratique moyenne, qui est définie comme suit :

p05-02.png

où n est le nombre de runs, p est la position de la position de transition proposée (qui peut varier de un à 49) dans le run i (qui varie de un à 100, car nous exécutons le système 100 fois en raison du facteur aléatoire de LDA et de la sélection aléatoire en cas de transitions multiples possibles) et r est la position de la transition réelle (à la position 25). Le package Python scikit-learn[3] a été utilisé pour calculer l'RMSE.

Notez que cette approche n'évalue pas directement les performances de LDA, mais se concentre plutôt sur la capacité du système global à identifier les limites. En d’autres termes, nous effectuons une évaluation extrinsèque.

## 4 Résultats

Pour étudier les performances du système d'identification de transition, nous présentons dans le tableau 2 les résultats RMSE du système, ainsi que ceux de la référence aléatoire et du système oracle. Ce tableau montre également ces informations pour chacune des configurations du nombre de sujets LDA.

De ces résultats, nous voyons que la RMSE de la ligne de base est d'environ 15. Notez que la ligne de base sélectionne toujours une position aléatoire pour la transition, qui peut aller de un à 49, avec la transition réelle à la position 25.

Notre système fonctionne parfaitement avec deux sujets LDA comme on peut le voir par le RMSE de 0,0 et un écart-type de 0,0 (rappelez-vous, des valeurs inférieures de RMSE sont meilleures car elles se rapportent à la distance de la position de la transition proposée par rapport à la position de la transition réelle). À chaque exécution, la position exacte de la transition est identifiée. En effet, LDA identifie qu'il y a deux sujets principaux qui peuvent être identifiés dans le texte complet et ceux-ci correspondent aux deux textes originaux qui ont été concaténés.

Tableau 2: Résultats RMSE de chaque système pour la gamme de sujets LDA. Notez que la base de référence ne repose pas sur LDA et n'a donc pas de sujets LDA fournis.

p06-01.png

La performance de notre système se dégrade progressivement lorsque plus de sujets LDA sont disponibles. Lorsque quatre sujets LDA sont disponibles, la performance est encore assez bonne avec un RMSE de 0,957, mais l'écart-type est déjà de 2,941, ce qui indique que si une mauvaise transition est identifiée, elle peut être relativement éloignée de la position réelle.

L'augmentation du nombre de sujets LDA diminue généralement les performances. Globalement, la RMSE moyenne augmente, indiquant que des positions incorrectes pour la transition sont plus souvent proposées. L'écart-type devient également relativement grand, ce qui indique à nouveau la dispersion des transitions proposées. Notez que la médiane devient également plus grande, ce qui souligne la plus grande dispersion. La légère amélioration du système à 22 sujets LDA est probablement due aux facteurs aléatoires de LDA et à la sélection de la transition appropriée. L'écart-type est relativement grand, il est donc peu probable qu'il s'agisse d'une réelle amélioration.

Si nous considérons maintenant les performances du système oracle, nous voyons que le système oracle, comme notre système, fonctionne bien avec un faible nombre de sujets LDA disponibles. Le fait que notre système ait déjà parfaitement fonctionné avec deux sujets LDA signifie que le système oracle ne peut pas s'améliorer puisque notre système sélectionne toujours la meilleure position pour la transition. Cependant, avec quatre sujets LDA disponibles, parfois le système oracle conduit à des exécutions qui ne contiennent pas la transition correcte. Ici, nous pouvons voir l'impact du facteur aléatoire de LDA car le système oracle sélectionne toujours la meilleure position de transition. Des transitions possibles incorrectes sont également trouvées, ce qui conduit à une note plus basse pour notre système avec quatre sujets LDA. La performance du système oracle se détériore également avec un plus grand nombre de sujets LDA, ce qui signifie que la transition correcte ne peut être trouvée dans aucune des transitions proposées selon la séquence de sujets LDA. Toutefois, la médiane demeure à 0, ce qui indique que la transition correcte est souvent proposée. Il y a des runs dans lesquels le facteur aléatoire de LDA conduit à des ensembles de transitions possibles où la transition correcte n'est pas proposée. En d'autres termes, la performance plus faible du système oracle avec un plus grand nombre de sujets LDA est le résultat du facteur aléatoire dans le système LDA, tandis que la différence entre le système oracle et notre système peut être attribuée à la sélection aléatoire des transitions lorsque plusieurs transitions possibles sont identifiées.

Pour appuyer l'idée que le nombre de transitions potentielles augmente avec le nombre de sujets LDA, nous pouvons examiner la corrélation entre le nombre de sujets LDA et le nombre de frontières possibles. Le calcul de la corrélation de Pearson donne une corrélation modérée significative (p < .0001) entre le nombre de sujets LDA et le nombre de frontières possibles avec r = .698 (un r > .70 est considéré comme une forte corrélation). La figure 1 montre la relation entre le nombre de sujets et le nombre de frontières possibles que le système identifie. L’axe des x du graphique montre le nombre de sujets LDA et l’axe des y le nombre de transitions potentielles identifiées par le système. Notez que la transparence des points dans le graphique indique la fréquence à laquelle cette situation se produit, avec des points plus sombres ayant une fréquence plus élevée. Nous constatons que l'augmentation du nombre de sujets LDA augmente effectivement le nombre de positions possibles pour les transitions. Cela entraîne des situations où notre système d'identification des transitions a plus de difficultés car il y a plus de transitions possibles à choisir. La ligne est calculée à l'aide de l'ajustement de régression polynomiale locale et la zone ombrée indique l'intervalle de confiance à 95%.

## 5 Discussion

En fin de compte, nous nous intéressons aux transitions qui se produisent dans les intrigues tout au long d'un texte littéraire. Cependant, étant donné la nature des histoires, cette tâche est difficile à accomplir. Un problème plus contenu est celui de l'identification des transitions dans les sujets des textes littéraires. Il ne devrait y avoir aucune contestation sur l'endroit où les transitions de sujet se produisent dans le texte, donc l'algorithme peut être évalué par rapport à une réponse claire. Nous proposons de construire sur cet algorithme à l'avenir afin qu'il puisse également identifier les transitions de ligne d'histoire.

p07-01.png

Figure 1 : La relation entre le nombre de sujets LDA et le nombre de transitions possibles proposées par le système. Les points les plus sombres indiquent une fréquence plus élevée de cette situation. La ligne indique l'ajustement de régression polynomiale locale et la zone ombrée autour de la ligne représente l'intervalle de confiance à 95%.

Dans cet article, nous avons proposé un système qui vise à identifier les transitions thématiques dans l'intrigue d'un texte en subdivisant d'abord le texte en fragments plus petits. Cette séquence d'extraits est utilisée comme entrée pour LDA, qui attribue des sujets à chacun des extraits. Ensuite, en se basant sur la taille de l'intersection des classes LDA des extraits "à gauche" et "à droite" de chacune des positions entre extraits, les meilleures transitions potentielles sont identifiées. Si plusieurs transitions potentielles sont trouvées, une est sélectionnée au hasard.

Le raisonnement derrière l'utilisation de la taille de l'intersection des sujets LDA des deux côtés de la transition potentielle est que les transitions montreront un changement de sujets. Le système actuel suppose que les sujets d'un côté de la transition ne se produiront pas de l'autre côté de la transition (ou au moins moins fréquemment). Cela signifie que l'approche décrite ici repose sur la performance de LDA dans l'assignation des sujets corrects.

Nous avons évalué le système avec des extraits de deux textes. On peut supposer qu'il serait le plus facile d'identifier la transition entre les textes si seulement deux sujets LDA sont demandés. Les résultats montrent que c'est effectivement vrai. Cependant, il peut arriver que les extraits d'un texte source contiennent déjà deux ou plusieurs sujets. Dans ce cas, LDA peut avoir des problèmes pour attribuer les bons sujets aux extraits. Essentiellement, dans ce cas, un sous-ajustement se produira. Cela correspond à l'idée décrite par Sbalchiero & Eder (2020).

Il est intéressant, cependant, que la performance diminue si le nombre de sujets LDA augmente. Le système n'évalue pas directement la performance du système LDA, il ne s'appuie que sur l'intersection des sujets. À partir de cela, nous pouvons conclure que l'augmentation du nombre de sujets LDA entraîne la création de sujets qui apparaissent fréquemment des deux côtés des transitions potentielles, ce qui introduit essentiellement du bruit lors de la décision de la meilleure transition. Encore une fois, cela montre que le système surajuste les données, toujours selon les résultats de Sbalchiero & Eder (2020).

Sur la base des résultats, nous voyons que le système proposé peut être utilisé pour identifier les transitions dans un texte. Le système est relativement stable, même si le système tente d'assigner plus de sujets LDA que ceux représentés dans le texte, le système a encore des performances raisonnables. Actuellement, cependant, plusieurs variables n'ont pas encore été évaluées, telles que l'influence des textes réels et la longueur des extraits. Nous savons déjà (encore une fois, sur la base de Sbalchiero & Eder (2020)) qu’il existe une relation entre ces variables.

## 6 Conclusion

Dans cet article, nous avons cherché à répondre à trois questions de recherche connexes. La première question portait sur la performance du système d'identification de transitions que nous avons introduit dans cet article. Ce système subdivise un texte plus long en plus petits extraits, qui sont l'entrée de LDA. Le système tente ensuite d'identifier les transitions possibles en considérant la taille de l'intersection des sujets LDA de chaque côté de la transition possible, qui peut se produire entre chaque paire d'extraits. Les positions qui montrent la plus petite intersection sont considérées comme des transitions possibles et si plus d'une est trouvée, le système en sélectionne une au hasard.

Le système surpasse systématiquement la base de référence, ce qui indique que les informations provenant de LDA sont en effet utiles. Lorsque plus de sujets LDA sont demandés, les performances baissent, mais des résultats parfaits ont été trouvés lorsque LDA a été exécuté avec seulement deux sujets.

La deuxième question traitait de l'influence de la sélection aléatoire du système dans le cas où plusieurs transitions étaient trouvées. Nous avons vu qu'un système oracle, qui sélectionne toujours la meilleure transition, conduit à des résultats quelque peu meilleurs, mais même avec le système oracle, la performance chute lorsque l'on utilise plus de sujets LDA. Parfois, le système oracle conduit à des résultats parfaits et parfois il ne le fait pas, ce qui est l'influence du facteur aléatoire dans le système LDA.

La troisième question portait sur l'influence du nombre de sujets LDA utilisés par le système. Nous voyons par le résultat que l'augmentation du nombre de sujets LDA conduit à des résultats inférieurs. Cela signifie que, avec un nombre plus élevé de sujets LDA, des sujets supplémentaires qui ne semblent pas vraiment décrire des sujets appropriés sont attribués aux extraits du texte. Nous pouvons en conclure qu'ils influencent les performances du système car plus de sujets peuvent être trouvés des deux côtés des transitions potentielles. Essentiellement, cela introduit plus de bruit dans les sujets LDA, en raison du sur-ajustement.

## 7 Travaux futurs

La recherche décrite dans cet article montre de bons résultats, mais soulève également des questions qui devraient être abordées dans les travaux futurs. Plus précisément, nous identifions trois domaines principaux pour les travaux futurs.

Tout d'abord, le système actuel n'identifie qu'une seule transition dans un texte. Les travaux futurs devront se concentrer sur l'extension du système pour permettre l'identification de plusieurs transitions. La même stratégie d'évaluation peut être prise car il est possible de concaténer trois textes ou plus ensemble. Cependant, la métrique d'évaluation devra être ajustée pour gérer plusieurs limites. Ce scénario, cependant, est plus proche du scénario que nous trouverions avec un vrai texte. Il n'est pas encore clair, exactement comment l'identification des transitions devra alors avoir lieu. Peut-être qu'une approche probabiliste qui attribue des probabilités pour chacune des positions entre les extraits, combinée avec un seuil peut fonctionner. Il n'est également pas clair quelle sera l'influence du nombre de sujets LDA.

Deuxièmement, les expériences actuelles n'ont été effectuées que sur des extraits d'une paire de textes. Certains des résultats spécifiques que nous avons trouvés (comme la baisse de performance autour de 22 sujets) peuvent être attribués à ces textes. Des expériences sur des paires supplémentaires de textes, par exemple, plus étroitement liées sémantiquement, peuvent fournir plus d'informations sur le comportement réel du système.

Enfin, nous pourrions vouloir étudier l'influence de la longueur des extraits utilisés lors de l'assignation des sujets LDA. Des travaux précédents, nous savons que LDA a besoin de textes d'une longueur particulière afin d'obtenir des probabilités raisonnables d'apprendre le modèle de sujet, mais des extraits très courts (par exemple, des phrases) nous permettent de mieux identifier les transitions dans le texte. Alternativement, nous pourrions utiliser des paragraphes comme extraits, si nous supposons qu'aucune transition ne se produira au sein d'un paragraphe.

## Notes

[1] https://www.nltk.org/

[2] https://spacy.io/

[3] https://scikit-learn.org

## Références

Aurnhammer, C., Cuppen, I., van de Ven, I. & van Zaanen, M. (2019), 'Manual annotation of unsupervised models: Close and distant reading of politics on reddit.', DHQ: Digital Humanities Quarterly 13(3).

Blei, D. M., Ng, A. Y. & Jordan, M. I. (2003a), 'Latent dirichlet allocation', the Journal of machine Learning research 3,993–1022.

Blei, D. M., Ng, A. Y. & Jordan, M. I. (2003b), 'Latent dirichlet allocation', J. Mach. Learn. Res. 3(null), 993–1022.

Chang, J., Gerrish, S., Wang, C., Boyd-graber, J. & Blei, D. (2009), Reading tea leaves: How humans interpret topic models, in Y. Bengio, D. Schuurmans, J. Lafferty, C. Williams & A. Culotta, eds, 'Advances in Neural Information Processing Systems', Vol. 22, Curran Associates, Inc.

Collins, W. (1861), Hide and Seek, Sampson Low.

Genette, G., Lewin, J. E. & Culler, J. D. (1980), 'Narrative discourse : an essay in method', Comparative Literature 32,413.

Gupta, A., Srinivasan, P., Shi, J. & Davis, L. S. (2009), Understanding videos, constructing plots learning a visually grounded storyline model from annotated videos, in '2009 IEEE Conference on Computer Vision and Pattern Recognition', IEEE, pp. 2012–2019.

Harris, Z. (1954), 'Distributional structure', Word 10(2-3), 146–162.

Huang, L. & Huant, L. (2013), Optimized event storyline generation based on mixture-event-aspect model, in 'Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing', pp. 726–735.

Jockers, M. L. & Mimno, D. (2013), 'Significant themes in 19th-century literature', Poetics 41,750–769.

Kodinariya, T. & Makwana, P. R. (2013), 'Review on determining number of cluster in k-means clustering', International Journal of Advance Research in Computer Science and Management Studies 1(6), 90–95.

Mill, J. S. (1861), Utilitarianism, Oxford University Press UK.

Moretti, F. (2013), Distant Reading, Verso, London.

Sbalchiero, S. & Eder, M. (2020), 'Topic modeling, long texts and the best number of topics. some problems and solutions', Quality & Quantity 54, 1095–1108.

Syed, S. & Spruit, M. (2017), Full-text or abstract? examining topic coherence scores using latent dirichlet allocation, in '2017 IEEE International Conference on Data Science and Advanced Analytics (DSAA)', pp. 165–174.

Wallach, H. M., Murray, I., Salakhutdinov, R. & Mimno, D. (2009), Evaluation methods for topic models, in 'Proceedings of the 26th Annual International Conference on Machine Learning', ICML '09, Association for Computing Machinery, New York, NY, USA, p. 1105–1112.

Zhou, D., Xu, H., Dai, X.-Y. & He, Y. (2016), Unsupervised storyline extraction from news articles., in 'IJCAI', pp. 3014–3021.
