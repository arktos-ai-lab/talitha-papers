> Machine translation (fr) of "Mining Naturally Romanized Seed Corpora without Romanizations" by Adrian Benton, Alexander Gutkin, Christo Kirov, Brian Roark, https://aclanthology.org/2026.lrec-1.234/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Extraction de corpus d'amorçage naturellement romanisés sans romanisations

Adrian Benton, Alexander Gutkin, Christo Kirov, Brian Roark

**Affiliations**  
Adrian Benton† Alexander Gutkin∘ Christo Kirov† Brian Roark‡  
Google Research, †New York; ∘London, UK; ‡Portland, OR  


## Résumé

Alors que l'écriture latine est utilisée de manière informelle par les locuteurs de nombreuses langues avec différents scripts natifs, les corpus d'écriture latine de haute qualité pour ces langues qui reflètent les romanisations naturelles réelles sont rares et souvent difficiles à collecter. Dans ce travail, nous proposons une méthode pour extraire des corpus de langues romanisées pour des langues pour lesquelles nous n'avons pas d'échantillons préexistants de texte naturellement romanisé, en nous concentrant sur le tigrigna comme cas de test. Tout d'abord, nous examinons l'efficacité de l'apprentissage des romanisations pour une langue basée sur des romanisations observées dans d'autres langues qui utilisent le même script natif. Nous évaluons ensuite de manière extrinsèque de telles méthodes en utilisant un modèle de romanisation entraîné sur des données amhariques pour améliorer la couverture du tigrinya romanisé dans un système d'identification de la langue. L'évaluation manuelle par deux locuteurs L1 et un locuteur L2 du tigrigna suggère que notre méthode extrait du texte tigrigna romanisé avec une précision acceptablement élevée.

## Mots-clés

identification de la langue, romanisation informelle, langue peu dotée, système d'écriture Ge'ez, tigrinya

## 1. Introduction

Les modèles de langage sont entraînés sur du texte dans les langues modélisées. Le texte naturel est une ressource plus abondante dans certaines langues que dans d'autres, comme le documentent, par exemple, Simons et al. (2022). Même dans les langues pour lesquelles du texte d'entraînement est disponible, tous les modes courants d'utilisation de la langue ne sont pas couverts par le texte disponible, ce qui entraîne un manque de couverture persistant (voir, par exemple, Joshi et al., 2019). Par exemple, certaines langues sont écrites nativement dans plus d'un script. Le pendjabi est écrit (en grande partie au Pakistan) en Shahmukhi, une écriture arabo-persane, et (en grande partie en Inde) en Gurmukhi, une écriture brahmique (Murphy, 2018). Cela peut conduire à des asymétries dans les types de systèmes de langage naturel disponibles pour les locuteurs pendjabi, en fonction du script qu'ils utilisent pour l'écrire. Un autre scénario d'utilisation très courant (et souvent sous-supporté) dans de nombreuses langues est la romanisation informelle, où les locuteurs de la langue utilisent le système d'écriture latin pour écrire la langue au lieu du système d'écriture natif, même s'il n'existe pas d'orthographe pour la langue dans le système d'écriture latin (Brandt, 2020).

La recherche d'échantillons de texte pour l'entraînement de modèles de langage naturels implique généralement l'utilisation de systèmes d'identification de la langue (LID) automatiques, qui dépendent eux-mêmes de collections d'échantillons de texte dans les langues d'intérêt pour l'entraînement. Pour de nombreuses langues même relativement sous-dotées, des ressources ouvertes telles que Wikipédia peuvent fournir un point de départ pour l'entraînement de systèmes LID. Pour le texte romanisé de manière informelle, cependant, de tels ensembles de données ne sont généralement pas disponibles. Pour couvrir ces scénarios de texte romanisé dans les systèmes LID en l'absence de corpus de texte préexistants, les données d'entraînement sont généralement synthétisées (Madhani et al. 2023a ; Benton et al. 2025) en translittérant automatiquement le texte du système d'écriture natif de la langue au système d'écriture latin (romanisation automatique).

En raison du grand nombre de langues régionales et de la diversité des scripts, les langues sud-asiatiques ont été l'objet principal des travaux récents sur le texte romanisé de manière informelle. De nombreuses langues d'Asie du Sud disposent de lexiques de romanisation publics (Roark et al., 2020; Madhani et al., 2023b), qui peuvent être utilisés pour entraîner des modèles de translittération afin de synthétiser du texte romanisé à partir de texte en système d'écriture natif (Madhani et al. 2023a; Kirov et al. 2024; Benton et al. 2025). De telles approches supposent donc des ressources de romanisation initiales suffisantes pour permettre la synthèse de données.

Qu'en est-il des langues pour lesquelles de telles ressources de romanisation ne sont pas disponibles? La création d’une nouvelle ressource exige des locuteurs natifs de la langue de translittérer un corpus de mots ou de phrases écrits dans un script vers leurs homologues dans un autre script. Le corpus peut être à l'origine dans l'écriture native de la langue, auquel cas les locuteurs natifs doivent romaniser le texte pour produire la ressource parallèle; ou le corpus peut être à l'origine dans l'écriture latine, auquel cas les locuteurs natifs doivent transcrire le texte dans l'écriture native.

La qualité de la ressource résultante dépendra à la fois de la qualité des translittérations du locuteur natif, ainsi que de la qualité du corpus d'entrée. Il y a des avantages et des inconvénients à utiliser soit des textes originaux natifs, soit des textes originaux en écriture latine. Comme indiqué précédemment, les corpus à système d'écriture natif sont généralement plus courants. Cependant, les romanisations induites de textes en écriture native peuvent manquer du naturel des textes romanisés spontanément, qui sont souvent produits dans des conditions informelles dans de nombreuses langues. Bien que le texte original en écriture latine puisse couvrir les registres informels communs, la translittération de celui-ci dans l'écriture native peut être une tâche plus difficile que la romanisation, en particulier si les mots ou les phrases sont présentés isolément, en dehors du contexte plus large dans lequel ils se sont produits. Les ressources qui incluent des translittérations dérivées à la fois de textes en écriture native et latine sont susceptibles de fournir une meilleure couverture des correspondances entre les scripts.

Dans cet article, nous examinons l'utilisation de données/modèles de romanisation existants couvrant d'autres langues qui utilisent le même système d'écriture natif comme moyen d'extraire des corpus d'amorçage romanisés initiaux dans une langue. Ces corpus d'amorçage peuvent être utilisés pour élaborer des lexiques de romanisation ou comme entrée supplémentaire pour améliorer les systèmes LID.

Avant d'aborder les cas manquant de données de romanisation parallèle, nous effectuons d'abord quelques expériences contrôlées préliminaires en regardant plusieurs langues d'Asie du Sud en utilisant les scripts Devanagari et Bengali, pour lesquels nous avons des lexiques de romanisation parallèles. Ces lexiques nous permettent d'évaluer intrinsèquement la qualité des romanisations dérivées de modèles entraînés sur des langues apparentées par rapport à celles dérivées de modèles entraînés sur la même langue. Au cours de ces expériences préliminaires, nous présentons une approche de romanisation alternative qui généralise mieux la performance de romanisation à travers les langues.

Nous fournissons ensuite une évaluation extrinsèque de notre approche via l'identification linguistique du tigrinya romanisé, qui, comme plusieurs langues voisines parlées dans la Corne de l'Afrique, est nativement écrit en écriture Ge'ez et est couramment romanisé de manière informelle (Yaqob, 1997; Bernal, 2005; Conrad, 2010; Afeworki, 2018). Le tigrigna possède une petite Wikipédia mais manque d'un lexique de romanisation disponible pour entraîner un modèle de translittération afin de synthétiser du texte pour l'entraînement du LID, donc nous nous appuyons sur des romanisations parallèles de l'amharique incluses dans le banc d'essai XTREME-UP (Ruder et al., 2023) pour la romanisation automatique à partir du système d'écriture guèze. L'ensemble de données synthétisées résultant est ajouté à un modèle d'identification de la langue qui est utilisé pour étiqueter le texte Common Crawl extrait de l'ensemble de données MADLAD-400 (Kudugunta et al., 2023). Des échantillons de texte étiquetés comme tigrigna romanisé sont ensuite évalués pour déterminer s'ils sont réellement du tigrigna romanisé. Les résultats dans diverses conditions montrent une précision de 90 % ou plus, avec un filtrage général indépendant de la langue donnant une précision très élevée au détriment d'un peu de rappel.

## 2. Contexte

## Romanisation

L'utilisation spontanée et informelle de l'écriture latine peut se produire dans des langues qui utilisent d'autres scripts pour de nombreuses raisons, telles que le manque (ou la méconnaissance) des claviers d'écriture natifs disponibles. Bien que les systèmes formels de romanisation soient largement utilisés pour la saisie de texte dans certaines langues, pour de nombreuses langues et cultures, l'adoption de systèmes formels est modeste, de sorte que les romanisations peuvent prendre de nombreuses formes. L'absence d'orthographe dans l'écriture latine et la variabilité orthographique correspondante peuvent rendre le traitement - ou même l'identification - du texte en écriture latine difficile. Les lexiques de romanisation peuvent aider à modéliser ces romanisations informelles.

Les lexiques de romanisation, par exemple les ensembles de données Dakshina (Roark et al., 2020) et Aksharantar (Madhani et al., 2023b), fournissent une ou plusieurs romanisations possibles pour chaque mot script natif donné. Par exemple, le lexique de romanisation Aksharantar pour l'hindi contient quatre entrées distinctes pour le mot "सवेरा" (qui signifie l'aube): savera, saveraa, sawera, et saweraa. Les principales distinctions ici incluent si la voyelle longue finale est représentée par une voyelle simple ou double en écriture latine, et si la deuxième syllabe commence par une consonne mieux représentée par 'v' ou 'w'. Compte tenu d'une ressource parallèle de ce type, un modèle séquence-à-séquence peut être entraîné pour convertir des chaînes dans l'écriture native en chaînes dans l'écriture latine. Ce type de synthèse de texte romanisé a été utilisé pour améliorer considérablement l’identification linguistique du texte romanisé de manière informelle (Benton et al., 2025).

En l'absence de telles ressources spécifiques à la langue, on pourrait essayer d'utiliser un système de romanisation universel, qui est généralement défini pour le script, pour fournir une orthographe latine canonique pour chaque mot. Cette orthographe canonique ne correspond pas nécessairement à ce que les locuteurs de la langue sont susceptibles de produire spontanément, et manque de la variabilité des romanisations naturellement observées. Néanmoins, un système de romanisation universel peut être utile en l'absence d'alternatives. Les systèmes uroman (Hermjakob et al., 2018) et uconv fournissent de telles romanisations universelles.

En ce qui concerne le système d'écriture guèze, des systèmes de romanisation éthiopienne générale ont été proposés, y compris celui de Firdyiwek et Yaqob (1997), qui est utilisé au sein du système morphologique HornMorpho (Gasser, 2011) pour trois langues régionales, dont le tigrigna. Dans la pratique, les locuteurs du tigrigna ne suivent pas ce schéma formel de romanisation ASCII. L'utilisation de la romanisation peut varier considérablement, même entre les communautés linguistiques. Par exemple, Fallon (2006, 2008) discute du blin, une langue couchitique vulnérable d'Érythrée qui existe dans un état de digraphie. Malgré une orthographe latine officielle introduite pour la langue par le gouvernement érythréen, l'écriture Ge'ez est préférée au sein de la diaspora comme moyen de mieux s'intégrer dans les communautés de langue tigrinya à l'étranger.

## Extraction de texte romanisé

Les travaux antérieurs sur l'exploitation de corpus romanisés de manière informelle se sont largement concentrés sur des langues ou des variantes dialectales sans orthographes établies. Le besoin de tels corpus est aigu (Blaschke et al., 2023; Ramponi, 2024). Millour et Fort (2020) fournissent de nombreux exemples de l'utilisation de registres orthographiques informels dans des «nouvelles langues écrites» du monde entier. Au-delà des approches manuelles de préservation des langues ou de collecte de corpus basées sur le crowdsourcing, telles que le corpus de Gronings, un dialecte bas saxon (Sekeres et al., 2024), les travaux antérieurs ont extrait des textes en écriture latine sous-dotés en utilisant des pipelines automatiques constitués d'une série d'étapes de filtrage. Parmi les exemples, citons le pipeline d’exploration de données pour le suisse-allemand (Linder et al., 2020) et un système de collecte de paroles de chansons en hindi romanisées (Gupta et al., 2012). Des listes d'autorisation et de blocage de haute précision ont été utilisées pour identifier divers créoles français (Dent et al., 2025). La méthode que nous proposons ici est complémentaire aux approches de filtrage par listes de mots.

Nous n'avons pas connaissance de travaux existants axés sur l'exploitation de textes romanisés de manière informelle pour les langues utilisant le système d'écriture Ge'ez natif, y compris le tigrinya. Le benchmark XTREME-UP (Ruder et al., 2023) comprend du texte amharique romanisé de manière informelle, qui a été obtenu manuellement auprès de locuteurs natifs en demandant la romanisation du texte Wikipedia en script Ge'ez. Le système d'identification de la langue GeezSwitch (Gaim et al., 2022) s'applique uniquement au texte écrit dans le script Ge'ez. Les grands modèles de langage (LLMs) et les bancs d'essai récents centrés sur l'Éthiopie, tels qu'EthioLLM (Tonja et al., 2024), ne semblent pas non plus inclure de texte d'entraînement romanisé de manière informelle, ni les jeux de données récents à grande échelle et à large couverture, tels que GlotCC (Kargaran et al., 2024), FineWeb2 (Penedo et al., 2025) ou DCAD-2000 (Shen et al., 2025).

Avant de nous pencher sur l'examen du tigrigna romanisé, nous présentons d'abord les méthodes de romanisation que nous utilisons tout au long de l'article, ainsi que quelques expériences préliminaires pour évaluer intrinsèquement l'utilité des modèles de romanisation entraînés sur des langues apparentées.

## 3. Méthodes de romanisation

Dans cet article, nos expériences nécessitent une romanisation à partir de trois scripts natifs: Devanagari, Bengali et Ge'ez. Dans cette section, nous présentons les méthodes que nous utilisons pour les langues et scripts spécifiques inclus dans les expériences.

## 3.1. Romanisateurs universels

En tant que romanisateurs de référence, ainsi que pour le prétraitement discuté dans la Section 3.2.2 ci-dessous, nous utilisons les deux méthodes de romanisation universelles mentionnées dans la Section 2 : uroman et uconv. Le système uroman produit une sortie d'écriture latine non diacritisée pour tous les scripts, avec certaines distinctions telles que la longueur des voyelles ou la gémination indiquée par le doublement. En revanche, la plupart des systèmes de romanisation fournis par uconv utilisent des signes diacritiques pour faire de telles distinctions. Par exemple, notre exemple précédent du mot hindi "सवेरा", qui avait quatre romanisations différentes dans le lexique Aksharantar, est romanisé par uroman comme "saveraa" et par uconv comme "savērā". Le fait de supprimer tous les diacritiques des caractères de base (par exemple, en convertissant savērā en savera) donne quelque chose de plus proche des romanisations naturellement présentes, bien qu'une telle conversion laisse des phénomènes tels que la suppression du schwa non traités. Nous désignerons les romanisations uconv dépouillées de diacritiques sous le nom de uconv′. Notez que les romanisations uroman et uconv′ (saveraa et savera) se trouvent dans l'ensemble des romanisations de ce mot dans le lexique Aksharantar, aux côtés de deux autres.

## 3.2 Données de romanisation

Les modèles de translittération que nous utilisons pour la romanisation dans cet article (voir la section 3.3) sont entraînés à partir de lexiques de romanisation parallèles. Ces lexiques de romanisation proviennent de sources différentes pour les écritures brahmiques et pour le guèze.

## 3.2.1 Scripts brahmiques

Les lexiques de romanisation de système d'écriture brahmique pour cette étude proviennent du jeu de données Aksharantar (Madhani et al., 2023b), qui contient des lexiques de romanisation pour 20 des 22 langues inscrites à la Constitution de l'Inde, dont 7 langues utilisant nativement le système d'écriture devanagari et 2 utilisant nativement le système d'écriture bengali. Le lexique de chaque langue est divisé en partitions d'entraînement, de validation et de test, et ici nous évaluons uniquement sur les partitions de validation après avoir entraîné les modèles de romanisation sur les partitions d'entraînement.

Les sept langues (codes ISO 639-3 indiqués entre parenthèses) qui utilisent le système d'écriture devanagari proviennent principalement de la famille de langues indo-aryennes : les langues modernes hindi (hin), konkani (kok), maithili (mai), marathi (mar) et népalais (nep) ; et la langue historique sanskrit (san). La langue tibéto-birmane Bodo (brx) utilise également le Devanagari. Deux langues indo-aryennes utilisent le système d'écriture bengali dans leurs systèmes d'écriture natifs : l'assamais (asm) et le bengali (ben). Les tailles de lexique varient - Bodo est le plus petit, avec moins de 34k mots de script natifs uniques dans la partition d'entraînement.

## 3.2.2. Romanisation universelle intermédiaire

En plus d'utiliser des méthodes de romanisation universelles comme lignes de base pour les expériences de romanisation en écriture brahmique dans la section 4, nous évaluons également leur utilisation comme représentations intermédiaires pour la romanisation pilotée par les données. Dans une telle approche, la chaîne de caractères du système d'écriture natif est d'abord passée à travers un système de romanisation universelle (dans nos expériences, uconv), qui est ensuite translittéré en utilisant des modèles entraînés sur des lexiques de romanisation, avec la romanisation universelle produite par uconv du côté source.

La justification de l'utilisation d'une telle représentation intermédiaire en écriture latine est que différentes langues peuvent utiliser et utilisent différents sous-ensembles de caractères des scripts qu'elles partagent, ce qui a un impact sur la couverture. Les écritures brahmique et ge'ez sont des abugidas, où un caractère représente généralement une séquence de consonnes et de voyelles — souvent appelées syllabes orthographiques ou aksara dans le cas des écritures brahmiques — et la conversion d'abord à une représentation alphabétique, où les voyelles et les consonnes sont des caractères distincts, peut permettre une généralisation plus facile. Ceci est particulièrement aigu pour Ge'ez, où chaque graphème est représenté par un seul point de code unicode. En revanche, les systèmes d'écriture brahmiques utilisent une gamme de diacritiques vocaliques, de sorte que même si une combinaison consonne / voyelle particulière n'est pas observée dans l'entraînement, une certaine généralisation peut être tirée sur la base de l'observation du diacritique dans d'autres contextes. En Ge'ez, chaque graphème est atomique, donc une telle généralisation inter-graphèmes est difficile. Par exemple, la syllabe orthographique pour /mu/ est représentée comme ሙ (U+1219) en ge'ez, alors qu'elle est représentée comme मु (deux points de code: U+092E et U+0941) en devanagari. Après la romanisation universelle, cependant, la consonne et la voyelle sont représentées séparément, ce qui donne des opportunités améliorées pour la généralisation.

Pour opérationnaliser une telle approche, on prend un lexique de romanisation existant et on remplace le mot du système d'écriture natif par le mot romanisé par uconv. Ce lexique modifié peut ensuite être utilisé pour entraîner un modèle de translittération en utilisant n'importe quelle méthode utilisée avec l'ensemble de données d'origine. Ensuite, au moment de l'inférence, la chaîne d'entrée est romanisée à l'aide du système de romanisation universel avant d'être translittérée à l'aide du modèle.

## 3.2.3 Script Ge'ez

Pour la seule condition de l'écriture Tigrinya Ge'ez, nous n'avons pas de lexique de romanisation préexistant à notre disposition. Au lieu de cela, nous construisons un lexique de romanisation pour l'amharique à partir des données de phrases complètes romanisées manuellement en amharique fournies dans le benchmark XTREME-UP (Ruder et al., 2023). Cela consiste en 2 120 phrases parallèles au total.

Nous avons construit un lexique de romanisation à partir de cela en effectuant un alignement de mots (délimités par des espaces blancs) entre les mots dans les chaînes de script natives originales avec leurs homologues romanisés. Cet alignement de mots impliquait plusieurs étapes de prétraitement. Tout d'abord, la normalisation des espaces blancs a été effectuée, puisque le caractère Ethiopic Wordspace (U+1361, ፡) a été utilisé de manière incohérente dans les données, même du côté du système d'écriture latin des phrases parallèles. Tous les espaces blancs, y compris Ethiopic Wordspace, ont été remplacés par un seul caractère d'espace ASCII. La représentation des nombres en éthiopien diffère de la notation décimale courante (Chrisomalis, 2010; Meyer et Wakjira, 2023) et la romanisation directe par uconv ne parvient pas à les romaniser correctement. Par exemple, la chaîne "፫፻፹፯" a été romanisée en "3100807" (en romanisant indépendamment chacun des caractères) au lieu de la valeur numérique correcte "387". De plus, les représentations des nombres en éthiopien et en chiffres décimaux étaient utilisées de manière incohérente du côté des données parallèles en script Ge'ez, donc une conversion personnalisée en valeurs décimales a été appliquée à toutes les chaînes de nombres éthiopiens.

Le passage du côté Ge'ez des phrases parallèles par uconv a donné une version romanisée universelle intermédiaire supplémentaire de chaque exemple. Pour faciliter l'alignement des mots, nous avons écarté les phrases où le nombre de mots délimités par des espaces blancs dans la chaîne romanisée par uconv différait du nombre de mots dans les romanisations produites par l'homme. Cela a abouti à l'élimination de 440 phrases, ce qui donne 1 680 phrases avec un mappage de mots un à un tel que prévu dans un lexique de romanisation. À partir de cette ressource, des modèles peuvent être construits pour romaniser soit directement à partir de l'écriture Ge'ez ou en utilisant la représentation intermédiaire uconv, comme discuté dans la Section 3.2.2.

## 3.3. Modélisation de la translittération

Dans ce travail, nous suivons Benton et al. (2025) en utilisant des modèles de 𝑛-grammes en paires (Bisani et Ney, 2008) dans les systèmes de romanisation pour synthétiser des données d'entraînement pour l'identification de la langue (LID) de texte romanisé. Comme dans ce travail, nous utilisons des méthodes décrites dans Kirov et al. (2024) pour entraîner des modèles de 𝑛-grammes en paires à partir de lexiques de mots sources/cibles appariés. Kirov et al. (2024) ont montré que de tels modèles sont compétitifs même avec des modèles neuronaux préentraînés beaucoup plus expressifs pour la romanisation, et Benton et al. (2025) ont montré que l'échantillonnage à partir de ces modèles donne des améliorations LID, probablement en raison de la variabilité orthographique résultant d'un manque d'orthographe.

Nous inférons des alignements de caractères entre les mots source et cible dans le lexique via l'espérance-maximisation (Dempster et al., 1977). Les mots sont contraints de s'aligner de manière monotone, et les caractères de chaque côté sont éventuellement autorisés à s'aligner sur la chaîne vide 𝜖 (par exemple, dans le cas où un mot contient plus de points de code Unicode que l'autre). Par exemple, dans l'ensemble d'entraînement de translittération XTREME-UP, le mot amharique "ማዕዘን" est réalisé comme "maizen" dans l'écriture latine. Un alignement possible entre ces deux chaînes serait, par exemple :

p05-01.png

Étant donné que les points de code de caractères Ge'ez représentent généralement des syllabes orthographiques, ils peuvent être implicitement associés à plus d'un caractère d'écriture latine (une consonne suivie d'une voyelle). Cela nécessitera l'utilisation de 𝜖 dans l'alignement, comme avec ማ dans cet exemple. Les exceptions dans l'exemple ci-dessus sont « ዕ », correspondant à l'API /ʕ/, qui peut ne pas être représenté explicitement dans une romanisation naturelle (parfois indiquée par une apostrophe), et « ን » qui est dans une forme qui supprime la voyelle inhérente. Si l'on utilise la sortie uconv (māʿǝzan) comme représentation intermédiaire, un alignement possible serait:

p05-02.png

Les modèles peuvent être entraînés à partir de l'un ou l'autre type d'alignement, permettant une exploration directe de l'utilité d'une telle représentation intermédiaire.

Après alignement, chaque paire de caractères source/cible est traitée comme un seul token, chaque chaîne de tokens de paires est traitée comme une séquence distincte, et un modèle de langage 𝑛-gramme est ajusté sur ce corpus de chaînes de tokens de paires. Nous représentons le modèle 𝑛-gramme de paires résultant sous forme de transducteur à états finis pondéré (WFST), en traitant chaque caractère côté source d'une paire (y compris 𝜖) comme entrée, et chaque caractère côté cible (y compris 𝜖) comme sortie. Ce transducteur est notre modèle de translittération appris, mappant des mots sources vers les mots cibles. Au moment de l'inférence, nous pouvons décoder les translittérations en fonction de la probabilité de produire la sortie conditionnée par l'entrée, sous les poids du modèle de langage 𝑛-gramme de paires. Les algorithmes de plus court chemin—y compris pour l'extraction des 𝑘-meilleurs chemins—sont efficaces, et pour l'inférence nous utilisons la bibliothèque OpenFst (Allauzen et al., 2007). Voir Kirov et al. (2024) pour plus de détails et des liens vers le code pour l'entraînement et l'inférence.

## 4. Expériences de romanisation

Pour les ensembles de validation Aksharantar de langues utilisant les systèmes d'écriture bengali et dévanagari, nous évaluons la performance intrinsèque de divers systèmes de romanisation, y compris les systèmes de romanisation universelle de référence et ceux basés sur la romanisation pilotée par les données, entraînés sur différentes langues. Entre autres, nous constatons que (1) les systèmes pilotés par les données entraînés surpassent les systèmes de romanisation universelle de référence ; et (2) une approche en deux étapes, qui effectue d'abord une romanisation universelle suivie d'une translittération pilotée par les données, atteint le meilleur transfert interlingue. La validation extrinsèque est abordée à la section 6.

## 4.1. Évaluation

Nous avons noté plus haut que la quantité de données d'entraînement disponibles dans Aksharantar diffère entre les langues, toutes les langues ayant au moins 33k mots uniques en script natif dans leurs lexiques. Pour améliorer la comparabilité entre les conditions, pour chaque langue, nous entraînons indépendamment 10 modèles de romanisation comme suit : 30k mots sont sélectionnés aléatoirement dans le lexique d'entraînement Aksharantar de la langue, et toutes les romanisations des mots sélectionnés sont incluses dans les données d'entraînement utilisées pour entraîner un modèle de romanisation à 𝑛-grammes en paires comme décrit dans la Section 3.3. Ensuite, pour chaque condition, nous exécutons 10 essais en utilisant ces modèles entraînés indépendamment et rapportons la performance moyenne à travers les essais.

En utilisant ces systèmes de romanisation, les mots dans la partition de validation pour chaque langue qui partage le même script natif sont romanisés en trouvant la romanisation la plus probable (chemin le plus court). Nous suivons Kirov et al. (2024) en évaluant la romanisation à l'aide du pourcentage de taux d'erreur de caractères le plus faible sur l'ensemble des romanisations de référence incluses dans la partition de validation pour ce mot. Pour chaque romanisation de référence, le pourcentage de taux d'erreur de caractères (CER%) est calculé pour la romanisation du système, c'est-à-dire la distance de Levenshtein par 100 caractères de référence. Le CER% le plus petit par rapport à l'ensemble de référence est le CER% minimum (mCER%).

## 4.2. Résultats

Le tableau 1 présente le mCER% pour une gamme de conditions. Le tableau supérieur 1(a) présente les méthodes qui prennent le mot de l'écriture native directement dans le système de romanisation. Pour chaque ligne, représentant une langue cible pour la romanisation, nous montrons les résultats pour les systèmes de romanisation entraînés sur des langues utilisant le même système d'écriture native, ainsi que deux références de romanisation universelle. Sans surprise, les taux d'erreur le long de la diagonale (entraînés sur la langue cible) sont les meilleurs pour chaque langue (d'où les caractères gras). Pour les langues indo-aryennes modernes—c'est-à-dire à l'exclusion du bodo (brx) et du sanskrit (san)—l'entraînement sur une autre langue indo-aryenne moderne fournit toujours des taux d'erreur substantiellement plus bas que ceux des références universelles. De cela, nous pouvons conclure que l'apprentissage d'un modèle de translittération sur des données, même avec une non-concordance des langues entre le temps d'entraînement et le temps d'inférence, fournit une utilité pour générer des romanisations naturelles. Cela s'applique aux langues écrites en Devanagari et en Bengali.

p06-01.png

p06-02.png

Tableau 1 : Pourcentage minimum du taux d'erreur de caractères (mCER%) pour la romanisation de langues écrites en Devanagari ou en Bengali en utilisant des systèmes entraînés sur des lexiques de romanisation dans différentes langues. Le tableau (a) contient les résultats lorsque la romanisation est effectuée directement à partir de l'entrée du système d'écriture natif, et inclut deux références de systèmes de romanisation généraux : uconv′ est la sortie de l'utilitaire ICU uconv, dépouillée de tout diacritique ; et le système de romanisation universelle uroman (Hermjakob et al., 2018). Le tableau (b) présente les résultats de romanisation lorsque l'entrée du système d'écriture natif est d'abord romanisée via uconv, puis translittérée davantage via des modèles entraînés sur des lexiques de romanisation de diverses langues.

Le taux d'erreur de Bodo se dégrade fortement lors de l'entraînement sur d'autres langues. Une partie de cela vient probablement de différences linguistiques importantes, car le bodo appartient à une famille de langues différente. Cependant, nous notons également que certaines romanisations de voyelles courantes dans le Bodo diffèrent considérablement de celles des autres langues. Par exemple, pour le mot d'origine sanskrite « आरोग्य » (signifiant santé), les six langues modernes utilisant la devanagari ont ce mot dans leur lexique de romanisation, et en bodo il est romanisé comme « arwgyo », contrairement aux autres langues, qui ont toutes « arogya » dans leur ensemble de romanisations. Le Bodo était à l'origine écrit en utilisant le système d'écriture latin (Sarmah, 2014), et conventionnellement, la lettre 'w' est utilisée pour indiquer une voyelle postérieure, fermée et non arrondie. L'utilisation courante de 'w' pour les romanisations de voyelles n'apparaît pas dans les autres langues, et ne peut donc pas être apprise à partir des données de ces autres langues.

Il est intéressant de noter que le sanskrit est mieux servi par le système de romanisation universelle uroman, ce qui indique que les romanisations du sanskrit sont plus formelles dans la représentation, par exemple, de la longueur des voyelles et de la gémination. Puisqu'il s'agit avant tout d'une langue liturgique, cette formalité accrue n'est pas surprenante.

Le tableau 1(b) ci-dessous présente les taux d'erreur lorsque la sortie uconv est utilisée comme représentation intermédiaire. Cela ne change pas beaucoup les performances lors de l'entraînement sur la langue cible elle-même, mais procure des améliorations modestes à la plupart des autres conditions. Pour l'écriture bengali, l'assamais montre d'importantes réductions du taux d'erreur avec cette méthode. Cela est dû en grande partie aux différences entre le bengali et l'assamais dans leur utilisation de diverses lettres «Ra» dans l'écriture bengali. Un manque total de couverture dans le lexique de romanisation bengali de deux variantes de 'Ra' utilisées abondamment en assamais (et également romanisées par uconv comme 'ra') a été corrigé par la romanisation universelle intermédiaire. Au-delà de l'amélioration face à une telle non-concordance marquée, cependant, cette technique aide principalement et, au moins pour les langues modernes apparentées, ne nuit jamais au transfert.

Ces résultats démontrent que le fait d'appartenir à la même famille de langues améliore effectivement le transfert par rapport à des familles de langues différentes, mais cela ne garantit en aucun cas de bonnes performances. L'assamais, par exemple, même avec la représentation intermédiaire uconv, a un mCER% autour de 25. Pourtant, il semble clair que l'utilisation d'une telle représentation intermédiaire est utile pour améliorer le transfert.

## 5. Méthodes d'extraction de texte romanisé

Nous décrivons maintenant nos méthodes pour extraire du texte romanisé pour les langues sous-dotées à partir d'un corpus de texte générique (Figure 1). Nous commençons par décrire chacun des ingrédients nécessaires à l'exécution de la recette, à la fois les modèles et les ensembles de données. Nous décrivons ensuite de manière pratique chacun de ces ingrédients pour chacune des langues de ce travail.

## Ingrédients nécessaires

Soit TL la langue cible pour la collecte de texte naturellement romanisé, et soit HRL une langue à ressources plus importantes (linguistiquement apparentée) écrite dans le même système d'écriture natif. Nous supposons avoir accès aux ressources suivantes :

Un lexique de romanisation HRL : une liste de mots écrits dans le système d'écriture natif, jumelés avec le même mot écrit en système d'écriture latin, comme décrit dans la section 3.2. Les romanisations devraient être représentatives des romanisations naturelles produites par les locuteurs natifs.

Un système universel de romanisation des scripts TL, tel que décrit dans la Section 3.1. Cela permet une représentation intermédiaire plus proche de la romanisation naturelle souhaitée que le script natif, ce qui s'est avéré bénéfique dans la Section 4.

Exemples de phrases en script natif TL. Dans nos expériences, il s'agit de l'ordre de quelques milliers de phrases de Wikipédia. Au moment de la rédaction de cet article, Wikipédia couvre 342 langues (dont le tigrigna est classé numéro 337 sur la base du nombre d'articles).

Un ensemble d'entraînement LID couvrant un large éventail de langues qui ne couvre pas déjà la langue cible (TL) dans le système d'écriture latin. Plusieurs jeux de données publics peuvent être utilisés à cette fin, notamment OpenLID (Burchell et al., 2023), GlotCC (Kargaran et al., 2024), et DCAD-2000 (Shen et al., 2025), bien que les deux derniers soient le résultat de l'application d'un modèle LID existant à des documents web.

Enfin, nous supposons l'accès à un corpus de texte Web général. Différents corpus sont disponibles publiquement, et sont généralement dérivés du dépôt Common Crawl, par exemple, MADLAD-400 (Kudugunta et al., 2023) ou C4 multilingue (Xue et al., 2021). Cela constitue l'ensemble à exploiter, et les documents n'ont pas besoin d'être filtrés par un modèle LID existant.

Notre méthode est esquissée dans la Figure 1.

## Détails du prétraitement

Le prétraitement des lexiques de romanisation et des exemples d'écriture native de Wikipédia en tigrigna a été effectué comme décrit dans la section 3.2.3.

Le texte web à partir duquel nous tenterons d'extraire des échantillons de tigrigna romanisé est tiré de la partition bruitée de MADLAD-400, qui n'a pas été filtrée avec l'identification de la langue. Cet ensemble de données comprend une union dédupliquée de tous les instantanés de Common Crawl disponibles en août 2022. Nous effectuons la segmentation par sauts de ligne, de sorte que notre extraction est au niveau du paragraphe plutôt que du document. Nous avons conçu un système, que nous appelons Common Scrawl, constitué d'une série de filtres qui nous permettent de nous concentrer sur un système d'écriture d'intérêt (dans ce cas, le latin) et d'éviter les sources courantes de bruit dans le texte web, telles que le texte non linguistique ou le texte passe-partout et d'autres classes de texte qui ne sont pas représentatives du langage naturel spontané. Tous les paragraphes consultés pour ces expériences ont été filtrés de manière minimale pour se composer principalement de texte en écriture latine.

Pour les expériences actuelles, il suffit de considérer deux sous-ensembles de paragraphes disjoints: le texte qui passe par toutes les étapes de filtrage (propre), et le texte qui est éliminé par une étape de filtrage (rejeté). Cela nous permet de comparer la précision du texte extrait avant et après le filtrage. Les détails complets des étapes de filtrage sont décrits à la section A de l'annexe.

## Tigrigna

Dans le cas de la TL tigrigna, nous considérons que la HRL est l'amharique. Nous utilisons uconv pour la romanisation universelle intermédiaire.

Nous avons collecté un échantillon de 5 005 phrases de tigrigna, contenant un total de 77 493 tokens provenant de Wikipedia pour une utilisation en tant qu'échantillon de système d'écriture natif. Nous avons ensuite romanisé cela en : (1) extrayant les 𝑘 meilleures romanisations pour chaque token ; (2) normalisant les scores du modèle de translittération sur la liste des 𝑘 meilleurs selon la méthode softmax ; et (3) échantillonnant à partir de cette liste selon la distribution résultante. Nous avons effectué dix passages sur le corpus d'écriture native, ce qui a donné dix corpus distinctement échantillonnés. Ceux-ci ont été concaténés pour former l'ensemble d'entraînement de tigrigna romanisé synthétique pour notre filtre LID.

Pour l'ensemble d'entraînement LID, nous avons également inclus 100 000 phrases en anglais et 10 000 phrases dans chacune des 303 langues non anglaises à écriture latine de l'ensemble de données MADLAD-400. Nous avons également inclus 10 000 phrases de données d'entraînement romanisées de manière synthétique pour les vingt langues sud-asiatiques romanisées fournies dans la tâche LID Bhasha-Abhijnaanam (Madhani et al., 2023a), car ces langues sont fréquemment écrites en système d'écriture latin sur le web mais ont une couverture et une qualité médiocres dans MADLAD. Nous entraînons un filtre LID fastText (Joulin et al., 2016) sur cet ensemble, et l'appliquons à un sous-ensemble nettoyé de la partition bruitée de MADLAD pour identifier les phrases en tigrigna avec au moins 50 % de confiance, et enfin ne faisons passer que les phrases classées avec la plus forte confiance pour que les annotateurs les évaluent.

p08-01.png

Figure 1 : Diagramme de la méthode d’extraction proposée. Les cylindres indiquent les lexiques de translittération, les symboles de bande indiquent le(s) document(s) textuel(s), et les modèles sont indiqués par des rectangles. Le gris indique une ressource préexistante, le bleu indique le dérivé, et le vert indique le produit résultant : texte romanisé naturellement à partir de la langue cible.

## Modèle d'identification de la langue

Dans ce travail, nous entraînons un modèle LID pour filtrer le tigrigna naturellement romanisé. Bien que les grands modèles de langage puissent également bien fonctionner comme modèles LID, ils sont coûteux à utiliser en pratique, et des modèles de capacité inférieure ont montré de bonnes performances comme filtres à l'échelle du web (Kargaran et al., 2023; Benton et al., 2025). Nous supprimons la ponctuation de tout texte avant l'entraînement / inférence et fixons les hyperparamètres LID fastText aux valeurs utilisées dans Benton et al. (2025).

## Détails du post-filtrage

Après le filtrage LID, nous avons appliqué un nettoyage léger pour épargner aux annotateurs la tâche de noter des textes bruités, ou des textes qui n'étaient clairement pas du langage naturel. Les phrases échantillonnées devaient contenir au moins trois mots observés dans l'ensemble d'entraînement synthétique en tigrigna, avoir au moins 70% de caractères ASCII, et pas plus de 10% des tokens délimités par des espaces pouvaient être des hashtags ou des noms d'utilisateur. De plus, nous avons supprimé toute phrase avec une faible entropie des trigrammes de caractères par rapport à l'ensemble des phrases identifiées comme étant du tigrigna en écriture latine (dans le deuxième décile ou moins). Il s'agissait d'éviter les textes anormalement répétitifs qui auraient pu passer le filtre LID. Nous avons également filtré toute chaîne contenant un mot indicatif de spam, par exemple, mp3, téléchargement.

p08-02.png

Tableau 2 : Nombre de phrases jugées romanisées en tigrigna par les annotateurs humains, soit par vote majoritaire, soit à l'unanimité. Notez que les corpus rejetés et propres sont des sous-ensembles stricts de tous.

## Évaluation manuelle du tigrigna

Nous avons travaillé avec trois annotateurs qui connaissaient le tigrigna. Deux étaient des locuteurs natifs, et le troisième était un locuteur natif d'une langue apparentée et suffisamment compétent pour pouvoir identifier si un morceau de texte était effectivement du tigrigna romanisé.

Nous avons extrait les 100 paragraphes de Tigrinya les plus fiables de (a) l'ensemble du corpus Web Text prétraité (tous); (b) le corpus filtré (propre); et (c) ce qui a été éliminé par filtrage (rejeté), qui est le complément du sous-ensemble propre. Nous avons pris l'union de ces paragraphes délimités par des sauts de ligne, résultant en 204 paragraphes au total, et les avons fournis aux annotateurs, qui ont codé si chaque phrase était effectivement en tigrigna romanisé. Nous avons considéré chacun de ces ensembles comme un corpus de texte web de base afin de valider également de manière extrinsèque notre pipeline de filtrage de texte web, offrant une estimation approximative du rappel perdu en raison du filtrage.

Les instructions à l'intention des annotateurs et une sélection de phrases et de commentaires annotés sont présentées à la section B.

## 6. Évaluation de l'extraction en tigrigna

Le tableau 2 détaille la proportion d'exemples de phrases romanisées en tigrinya authentiques par corpus source et méthode de réconciliation des annotateurs. Sur les 204 phrases en tigrigna extraites avec la plus forte confiance, les annotateurs étaient unanimes pour dire que 183 (89,7 %) étaient en tigrigna, avec un accord majoritaire sur 186 (91,2 %) phrases ; 17 (8,3 %) n'étaient pas considérées comme étant en tigrigna par unanime accord. Les quatre phrases restantes avec désaccord de l'annotateur étaient typiquement des phrases mélangeant des mots de différentes langues. Par exemple, l'utilisation de « habibi », un emprunt à l'arabe, dans « Korchach nay benay eka habibi », ou « Yew tse' ana eyu kabzi'atom » qu'un annotateur a jugé contenir principalement de l'amharique même s'ils ont convenu que « kabzi'atom » était du tigrigna.

Bien que notre filtrage initial élimine du texte contenant des phrases légitimes en tigrigna romanisé (comme en témoigne un accord unanime de 84 % sur l'ensemble rejeté), cette précision peut ne pas être acceptable pour une utilisation ultérieure. Le bénéfice du filtrage est démontré par la précision sur l'ensemble propre. Là, 99 phrases sur 100 ont été jugées comme étant du tigrigna par vote majoritaire, l'absence d'unanimité étant due à de possibles emprunts et à une alternance codique. De nombreux faux positifs sur le corpus rejeté sont manifestement artificiels, y compris des chaînes d'URL (« webnet.gov.bz webnet.net.bz webnet.org.bz webnet.bj webnet.gouv.bj webnet.mil.bj ») et des cycles absurdes à travers des n-grammes de caractères (« zta-ztz : zte ztg ztl ztm ztn ztp ztq zts ztt ztu ztx zty »). Bien que le rappel dans notre processus de filtrage puisse être amélioré, la procédure d'extraction que nous décrivons ici est indépendante de la forme du corpus web. Selon la précision requise, on peut appliquer des contraintes de filtrage de qualité plus ou moins strictes.

## 7. Discussion et conclusions

Dans cet article, nous avons démontré l'utilité des romanisations synthétiques issues de modèles entraînés sur des langues apparentées pour l'entraînement de systèmes d'identification de la langue pour texte romanisé. Nous avons présenté des preuves en faveur de l'utilisation d'une romanisation universelle intermédiaire pour améliorer un tel transfert interlingue. Les conditions précises pour un transfert de modèle de romanisation réussi restent floues : même des langues régionales apparentées comme l'assamais et le bengali ont donné des résultats relativement médiocres en transfert interlingue.

## 8. Remerciements

Les auteurs remercient Daniel Adonai, Milen Haile et Helen Mehreteab pour leur aide dans les expériences de cet article, et Cibu Johny pour ses suggestions utiles pour une version préliminaire de cet article.

## 9. Déclaration éthique

L'objectif de ce travail est d'améliorer la capacité du domaine à inclure des ensembles d'entraînement équilibrés et inclusifs pour les modèles de langage naturel. L'inclusion de textes représentatifs de langues généralement sous-représentées et de scénarios d'utilisation améliore l'accessibilité des systèmes de traitement du langage naturel, en particulier pour des modes importants, largement utilisés et chroniquement sous-représentés tels que la romanisation informelle.

## 10. Limites

Compte tenu de la nature généralement informelle de la romanisation dans de nombreuses langues, certains styles de romanisation peuvent être mal capturés par nos méthodes, conduisant à un biais dans les modèles résultants. En effet, même lorsque des schémas de romanisation explicites sont officiellement recommandés, il peut y avoir des schémas concurrents qui sont capturés de manière variable par nos méthodes, ce qui peut entraîner un biais de modélisation, que la romanisation soit informelle ou non. Le choix d'une langue bien dotée sur laquelle baser l'apprentissage par transfert de la romanisation peut ne pas être aussi clair qu'il l'était avec l'amharique pour le tigrigna, et ce choix n'est pas quelque chose que nous explorons dans cet article.

## Notes

1 Comme le pinyin en chinois.

2 uconv fait partie des bibliothèques ICU fournies par le Consortium Unicode : https://icu.unicode.org.

3 Les trois langues à système d'écriture latin incluses comme données de prétraînement dans EthioLLM sont l'anglais, l'oromo et le somali, qui sont toutes formellement écrites en système d'écriture latin.

4 Pour deux des scripts que nous étudions dans cet article, le devanagari et le bengali, uconv fournit un système de romanisation unique. Pour le script Ge'ez, cependant, il existe plusieurs systèmes de romanisation supportés disponibles en uconv, et pour ce travail, nous utilisons la translittération Ethiopic-Latin/BGN.

5 https://huggingface.co/datasets/ai4bharat/Aksharantar

6 Disponible en suivant les instructions de téléchargement à l'adresse https://github.com/google-research/xtreme-up. Les partitions d'entraînement, de validation et de test proviennent des fichiers Ethi2Latn.am.jsonl sous le sous-répertoire transliteration.

7 Les variances sont rapportées dans la section de l'annexe C.

9 https://ti.wikipedia.org/

10 Par exemple, Kudugunta et al. (2023) soulignent plusieurs problèmes de qualité pour ces langues en Annexe 4, « Monolingual Data Details ».

## 11. Références bibliographiques

Niat Gebremichael Afeworki. 2018. Eritrean nationalism and the digital diaspora: Expanding diasporic networks via Twitter. Master's thesis, African Studies, University of California (UCLA), Los Angeles, CA.

Cyril Allauzen, Michael Riley, Johan Schalkwyk, Wojciech Skut, and Mehryar Mohri. 2007. OpenFst: A general and efficient weighted finite-state transducer library. In Proceedings of 12th International Conference on Implementation and Application of Automata (CIAA), pages 11–23, Prague, Czech Republic. Springer.

Adrian Benton, Alexander Gutkin, Christo Kirov, and Brian Roark. 2025. Improving informally romanized language identification. In Proceedings of EMNLP, forthcoming.

Victoria Bernal. 2005. Eritrea on-line: Diaspora, cyberspace, and the public sphere. American Ethnologist, 32(4):660–675.

Maximilian Bisani and Hermann Ney. 2008. Joint-sequence models for grapheme-to-phoneme conversion. Speech Communication, 50(5):434–451.

Verena Blaschke, Hinrich Schuetze, and Barbara Plank. 2023. A survey of corpora for Germanic low-resource languages and dialects. In Proceedings of the 24th Nordic Conference on Computational Linguistics (NoDaLiDa), pages 392–414, Tórshavn, Faroe Islands. University of Tartu Library.

Carmen Brandt. 2020. From a symbol of colonial conquest to the scripta franca: The Roman script for South Asian languages. In Carmen Brandt and Hans Harder, editors, Wege durchs Labyrinth: Festschrift zu Ehren von Rahul Peter Das, pages 1–36. CrossAsia-eBooks, Heidelberg, Germany.

Ralf Brown. 2014. Non-linear mapping for improved identification of 1300+ languages. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 627–632, Doha, Qatar. Association for Computational Linguistics.

Laurie Burchell, Alexandra Birch, Nikolay Bogoychev, and Kenneth Heafield. 2023. An open dataset and model for language identification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 865–879, Toronto, Canada. Association for Computational Linguistics.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Stephen Chrisomalis. 2010. Numerical notation: A comparative history, chapter Alphabetic Systems. Cambridge University Press, Cambridge, UK.

Jacob Cohen. 1960. A coefficient of agreement for nominal scales. Educational and psychological measurement, 20(1):37–46.

Bettina Conrad. 2010. "We are the Prisoners of our Dreams": Long-distance Nationalism and the Eritrean Diaspora in Germany. Ph.D. thesis, Department of Social Sciences, University of Hamburg, Hamburg, Germany.

Arthur P. Dempster, Nan M. Laird, and Donald B. Rubin. 1977. Maximum likelihood from incomplete data via the EM algorithm. Journal of the Royal Statistical Society: series B (methodological), 39(1):1–22.

Rasul Dent, Pedro Ortiz Suarez, Thibault Clérice, and Benoît Sagot. 2025. Krèyolid from language identification towards language mining. arXiv preprint arXiv:2503.06547.

Paul D. Fallon. 2006. Blin orthography: a history and an assessment. In Selected proceedings of the 36th Annual Conference on African Linguistics (ACAL), pages 93–98, Statesboro, GA.

Paul D. Fallon. 2008. Language development in Eritrea: The case of Blin. In Barbara Soukup, Lyn Fogle, Jia Jackie Lou, Kendall A. King, and Natalie Schilling-Estes, editors, Endangered and Minority Languages and Language Varieties: Sustaining Linguistic Diversity, chapter 10, pages 145–158. Georgetown University Press, Washington DC.

Yitna Firdyiwek and Daniel Yaqob. 1997. The system for Ethiopic representation in ASCII. https://www.researchgate.net/publication/2682324_The_System_for_Ethiopic_Representation_in_ASCII.

Fitsum Gaim, Wonsuk Yang, and Jong C. Park. 2022. GeezSwitch: Language identification in typologically related low-resourced East African languages. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6578–6584, Marseille, France. European Language Resources Association.

Michael Gasser. 2011. HornMorpho: a system for morphological processing of Amharic, Oromo, and Tigrinya. In Proceedings of Conference on Human Language Technology for Development, pages 94–99, Alexandria, Egypt. https://github.com/hltdi/HornMorpho.

Kanika Gupta, Monojit Choudhury, and Kalika Bali. 2012. Mining Hindi-English transliteration pairs from online Hindi lyrics. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2459–2465, Istanbul, Turkey. European Language Resources Association (ELRA).

Ulf Hermjakob, Jonathan May, and Kevin Knight. 2018. Out-of-the-box universal Romanization tool uroman. In Proceedings of ACL 2018, System Demonstrations, pages 13–18, Melbourne, Australia. Association for Computational Linguistics.

Bhakti Jadhav, Himanshu Dutta, Shruti Kanitkar, Malhar Kulkarni, and Pushpak Bhattacharyya. 2025. An introduction to computational identification and classification of Upamā alaṇkāra. In Computational Sanskrit and Digital Humanities - World Sanskrit Conference 2025, pages 1–14, Kathmandu, Nepal. Association for Computational Lingustics.

Pratik Joshi, Christain Barnes, Sebastin Santy, Simran Khanuja, Sanket Shah, Anirudh Srinivasan, Satwik Bhattamishra, Sunayana Sitaram, Monojit Choudhury, and Kalika Bali. 2019. Unsung challenges of building and deploying language technologies for low resource language communities. In Proceedings of the 16th International Conference on Natural Language Processing, pages 211–219, International Institute of Information Technology, Hyderabad, India. NLP Association of India.

Armand Joulin, Edouard Grave, Piotr Bojanowski, Matthijs Douze, Hérve Jégou, and Tomas Mikolov. 2016. FastText.zip: Compressing text classification models. arXiv preprint arXiv:1612.03651.

Amir Hossein Kargaran, Ayyoob Imani, François Yvon, and Hinrich Schuetze. 2023. GlotLID: Language identification for low-resource languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 6155–6218, Singapore. Association for Computational Linguistics.

Amir Hossein Kargaran, François Yvon, and Hinrich Schütze. 2024. GlotCC: An open broad-coverage CommonCrawl corpus and pipeline for minority languages. Advances in Neural Information Processing Systems, 37:16983–17005.

Christo Kirov, Cibu Johny, Anna Katanova, Alexander Gutkin, and Brian Roark. 2024. Context-aware transliteration of Romanized South Asian languages. Computational Linguistics, 50(2):475–534.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. MADLAD-400: A multilingual and document-level large audited dataset. Advances in Neural Information Processing Systems (NeurIPS), 36:67284–67296.

Lucy Linder, Michael Jungo, Jean Hennebert, Claudiu Cristian Musat, and Andreas Fischer. 2020. Automatic creation of text corpora for low-resource languages from the Internet: The case of Swiss German. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2706–2711, Marseille, France. European Language Resources Association.

Marco Lui and Timothy Baldwin. 2012. langid.py: An off-the-shelf language identification tool. In Yash Madhani, Mitesh M. Khapra, and Anoop Kunchukuttan. 2023a. Bhasa-Abhijnaanam: Native-script and romanized language identification for 22 Indic languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 816–826, Toronto, Canada. Association for Computational Linguistics.

Yash Madhani, Sushane Parthan, Priyanka Bedekar, Gokul Nc, Ruchi Khapra, Anoop Kunchukuttan, Pratyush Kumar, and Mitesh Khapra. 2023b. Aksharantar: Open Indiclanguage transliteration datasets and models for the next billion users. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 40–57, Singapore. Association for Computational Linguistics.

Ronny Meyer and Bedilu Wakjira. 2023. Scripts and writing in Ethiopia. In Ronny Meyer, Bedilu Wakjira, and Zelealem Leyew, editors, The Oxford Handbook of Ethiopian Languages, Oxford Handbooks, pages 86–100. Oxford University Press, Oxford, UK.

Alice Millour and Karën Fort. 2020. Text corpora and the challenge of newly written languages. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-resourced languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 111–120, Marseille, France. European Language Resources association.

Anne Murphy. 2018. Writing Punjabi across borders. South Asian history and culture, 9(1):68–91.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. FineWeb2: One pipeline to scale them all — adapting pretraining data processing to every language. arXiv preprint arXiv:2506.20920. https://github.com/huggingface/fineweb-2.

Alan Ramponi. 2024. Language varieties of Italy: Technology challenges and opportunities. Transactions of the Association for Computational Linguistics, 12:19–38.

Brian Roark, Lawrence Wolf-Sonkin, Christo Kirov, Sabrina J. Mielke, Cibu Johny, Isin Demirsahin, and Keith Hall. 2020. Processing South Asian languages written in the Latin script: the Dakshina dataset. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2413–2423, Marseille, France. European Language Resources Association.

Sebastian Ruder, Jonathan H. Clark, Alexander Gutkin, Mihir Kale, Min Ma, Massimo Nicosia, Shruti Rijhwani, Parker Riley, Jean-Michel A Sarr, Xinyi Wang, John Wieting, Nitish Gupta, Anna Katanova, Christo Kirov, Dana L. Dickinson, Brian Roark, Bidisha Samanta, Connie Tao, David I. Adelani, Vera Axelrod, Isaac Caswell, Colin Cherry, Dan Garrette, Reeve Ingle, Melvin Johnson, Dmitry Panteleev, and Partha Talukdar. 2023. XTREME-UP: A user-centric scarce-data benchmark for under-represented languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 1856–1884, Singapore. Association for Computational Linguistics.

Satyendra Kumar Sarmah. 2014. Script movement among the Bodo of Assam. Proceedings of the Indian History Congress, 75:1335–1340.

Hedwig G. Sekeres, Wilbert Heeringa, Wietse de Vries, Oscar Yde Zwagers, Martijn Wieling, and Goffe Th. Jensma. 2024. Developing infrastructure for low-resource language corpus building. In Proceedings of the 3rd Annual Meeting of the Special Interest Group on Under-resourced Languages @ LREC-COLING 2024, pages 72–78, Torino, Italia. ELRA and ICCL.

Yingli Shen, Wen Lai, Shuo Wang, Xueren Zhang, Kangyang Luo, Alexander Fraser, and Maosong Sun. 2025. DCAD-2000: A multilingual dataset across 2000+ languages with data cleaning as anomaly detection. arXiv preprint arXiv:2502.11546. https://huggingface.co/datasets/openbmb/DCAD-2000.

Gary F. Simons, Abbey L. L. Thomas, and Chad K. K. White. 2022. Assessing digital language support on a global scale. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4299–4305, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Atnafu Lambebo Tonja, Israel Abebe Azime, Tadesse Destaw Belay, Mesay Gemeda Yigezu, Moges Ahmed Ah Mehamed, Abinew Ali Ayele, Ebrahim Chekol Jibril, Michael Melese Woldeyohannis, Olga Kolesnikova, Philipp Slusallek, Dietrich Klakow, and Seid Muhie Yimam. 2024. EthioLLM: Multilingual large language models for Ethiopian languages with task evaluation. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 6341–6352, Torino, Italia. ELRA and ICCL.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Daniel Yaqob. 1997. Transliteration on the Internet: the case of Ethiopic. In Proceedings of the International Symposium on Multilingual Information Processing, Tsukuba, Japan.

## A. Filtrage de texte Web de Common Scrawl

Nous décrivons ici le filtrage que nous avons appliqué à la collection de documents bruités MADLAD avant l'extraction pour le tigrigna romanisé. Nous ne partons pas de la collection "propre" de MADLAD car cet ensemble a déjà été filtré au niveau du document par un modèle d'identification de la langue qui ne couvre pas le tigrigna romanisé (Kudugunta et al., 2023). En d'autres termes, une grande partie du texte Web qui nous intéresse a déjà été supprimée de MADLAD « clean ».

La sélection de texte se déroule en plusieurs étapes. Premièrement, certains sous-ensembles de documents sont exclus en fonction de contraintes générales au niveau du document. Deuxièmement, les paragraphes délimités par des sauts de ligne sont filtrés pour garantir qu'ils sont principalement en système d'écriture latin et ne proviennent pas de langues déjà très riches en ressources. Enfin, une série de filtres sont conçus pour éliminer le texte non linguistique et de qualité inférieure (par exemple, le texte passe-partout). En appliquant ces filtres, nous visons à produire un corpus de texte naturel issu de langues sous-représentées, qui sont généralement exclues par les pipelines qui s'appuient fortement sur le filtrage d'identification des langues.

Nous décrivons ensuite les filtres au niveau du document et du paragraphe, puis présentons une validation manuelle des filtres ciblant les paragraphes non linguistiques et de faible qualité.

## A.1. Filtres au niveau du document

Les documents entiers contenant soit (1) une ligne de droit d'auteur, (2) un certain nombre d'expressions indicatrices de faible qualité (par exemple, indiquant des jeux de hasard ou de la pornographie), ou (3) des chaînes de type Lorem Ipsum ont été supprimés avant le traitement ultérieur. La présence de tels indicateurs dans un document a été jugée suffisante pour soustraire l'ensemble du document à l'examen.

## A.2. Descriptions des filtres de paragraphe

Nous segmentons naïvement les documents par délimiteur de nouvelle ligne, et considérons chacun de ces blocs de texte comme un paragraphe.

Les filtres de paragraphe sont présentés dans l'ordre dans lequel ils ont été appliqués. Les quatre premiers filtres garantissent que le paragraphe est à la fois (a) non étiqueté par un système d'identification de la langue comme appartenant à un ensemble de langues bien dotées ; et (b) que l'échantillon se compose principalement de mots en système d'écriture latin susceptibles d'encoder une langue. D'autres filtres tentent de supprimer le texte de mauvaise qualité qui ne correspond probablement pas à la production spontanée de langage naturel, par exemple, le spam ou le texte passe-partout, le texte non linguistique et le bruit général.

## A.2.1 Suppression des langues bien dotées

Notre objectif est d'extraire du texte sous-représenté, de sorte que les paragraphes qui ont été étiquetés avec confiance comme appartenant à des langues courantes à écriture latine ont été écartés. Le texte étiqueté par un moteur d'identification de langues propriétaire avec les codes ISO-639-2 suivants a été supprimé : af, az, ca, cs, da, de, en, es, et, eu, fi, fil, fr, gl, hr, hu, id, is, it, la, lt, lv, ms, nl, no, pl, pt, ro, sk, sl, sq, sv, tr, uz, ou vi. Pour le présent article, les paragraphes étiquetés comme appartenant à l'une des langues ci-dessus avec une confiance supérieure à 0,7 ont été écartés.

## A.2.2. Nombre minimal de mots

Les paragraphes contenant moins d'un nombre minimum (dans le présent document, 5) de mots délimités par des espaces blancs, chacun composé d'au moins un caractère du système d'écriture latin autre qu'un signe de ponctuation ou un chiffre, ont été écartés.

## A.2.3. Pourcentage minimum de mots

Les paragraphes contenant moins d'un pourcentage minimum (dans cet article, 90 %) de mots délimités par des espaces contenant au moins un caractère du système d'écriture latin autre qu'un signe de ponctuation ou un chiffre ont été écartés.

## A.2.4 Nombre maximal de caractères non latins

Les paragraphes avec plus d'un pourcentage maximum (dans cet article, 10%) de caractères tombant en dehors de l'écriture latine (en ignorant les espaces blancs et la ponctuation) ont été éliminés.

## A.2.5. Nombre de mots sous forme standard

Nous étiquetons les mots délimités par des espaces "forme standard" s'ils répondent à toutes les conditions suivantes : (1) ne commencent pas par un symbole de hashtag ; (2) ont au moins 50 % de leurs caractères dans le système d'écriture latin, sans compter la ponctuation ou les chiffres ; et (3) ont des modèles de casse standard, c'est-à-dire soit entièrement en minuscules, soit entièrement en majuscules ou seulement la première lettre capitalisée.

Les paragraphes contenant moins d'un nombre minimum (dans le présent document, 3) de mots délimités par des espaces blancs « de forme standard » ont été écartés.

## A.2.6. Pourcentage de mots de forme standard

Suivant la définition des mots « forme standard » ci-dessus, les paragraphes contenant moins d'un pourcentage minimum (dans le présent document, 30 %) de mots « forme standard » délimités par des espaces blancs ont été écartés.

## A.2.7. Longueur maximale de mot

Les paragraphes contenant un ou plusieurs mots délimités par des espaces blancs qui comportent plus d'un nombre maximum de caractères (dans le présent document, 100) ont été écartés.

## A.2.8 Longueur maximale des mots mixtes

Définissons un mot « mixte » comme un mot délimité par des espaces blancs avec des lettres du système d'écriture latin (pas de ponctuation ou de chiffres) entrecoupées d'un ou plusieurs caractères de ponctuation, de chiffres ou de caractères d'un système d'écriture non latin. Les paragraphes contenant un ou plusieurs mots mixtes composés de plus d'un nombre maximal de caractères (dans cet article, 30) ont été écartés.

## A.2.9. On dirait une liste

Les paragraphes qui semblaient consister en une liste d'éléments relativement courts et délimités ont été éliminés.

## A.2.10. ressemble à du code

Les paragraphes qui ressemblaient à du code ou qui étaient lourdement balisés ont été écartés.

## A.2.11. On dirait Lorem Ipsum

Les paragraphes qui correspondaient aux chaînes Lorem Ipsum ont été écartés. Notez qu'il y avait aussi une contrainte au niveau du document appliquant un filtrage similaire pour rejeter des documents entiers.

## A.2.12. Longueur maximale de paragraphe

Les paragraphes contenant plus d'un nombre maximum de points de code Unicode (pour ce document, 36 000) ont été écartés.

## A.2.13. Longueur maximale entre délimiteurs

Les paragraphes contenant des étendues sans délimiteurs de texte (par exemple, la ponctuation telle que la virgule ou le point) consistant en plus d'un nombre maximum de points de code Unicode (pour cet article, 4 100) ont été éliminés.

## A.2.14. Texte passe-partout / qualité médiocre

Les paragraphes qui correspondaient de manière répétée à des mots issus d'un petit vocabulaire manuellement sélectionné associé à des classes larges de contenu web de faible qualité (par exemple, spam) ont été écartés. Notez qu'il y avait aussi une contrainte au niveau du document appliquant un filtrage similaire pour rejeter des documents entiers.

## A.2.15. Pourcentage d'ACTG

Les paragraphes avec plus d'un pourcentage maximum (dans cet article, 90%) de mots délimités par des espaces blancs constitués uniquement des caractères ACTG ont été éliminés. Ceux-ci représentent généralement des bioséquences. ACUG est également testé, pour couvrir les séquences d'ARN.

## A.2.16. Maximum de mots alphanumériques

Définissez un mot "alphanumérique" comme un mot délimité par des espaces blancs avec des chiffres et des lettres, mais sans ponctuation, par exemple, C3PO. Les paragraphes contenant plus d'un nombre maximum de mots alphanumériques (dans le présent document, 100) sans aucune ponctuation ont été écartés.

## A.2.17. Pourcentage dans la classe de longueur maximale

Soit 𝐿̂ la longueur maximale en points de code Unicode de n'importe quel mot délimité par des espaces blancs dans un paragraphe. Pour les paragraphes contenant plus d'un certain nombre minimum de mots (dans cet article, 100), si le pourcentage de mots dans le paragraphe ayant une longueur 𝐿̂ est supérieur à un certain pourcentage maximum (dans cet article, 95 %), le paragraphe a été écarté.

## A.2.18. Ratio type/token minimal

Pour les paragraphes avec plus d'un certain nombre minimum de mots délimités par des espaces blancs (dans cet article, 100), si le rapport du nombre de types de mots dans le paragraphe au nombre de tokens de mots dans le paragraphe tombe en dessous d'un certain minimum (dans cet article, 0,02), le paragraphe a été rejeté.

## A.2.19. Modèle de paragraphe répétitif

Pour les paragraphes avec plus d'un certain nombre minimum de mots délimités par des espaces blancs (dans cet article, 10), si soit (1) un mot sur deux – pair ou impair – est le même mot ; soit (2) chaque mot est constitué du même caractère unique, le paragraphe a été écarté.

## A.2.20. Pourcentage de mots avec le même premier caractère

Pour les paragraphes avec plus d'un certain nombre minimum de mots délimités par des espaces (dans ce document, 10), si le pourcentage de mots dans le paragraphe qui commencent par le même caractère initial (indépendamment de l'identité du caractère) dépasse un certain maximum (dans ce document, 95%), le paragraphe a été rejeté.

## A.2.21. Pourcentage de mots avec le même premier symbole

Pour les paragraphes avec plus d'un certain nombre minimum de mots délimités par des espaces (dans ce document, 10), si le pourcentage de mots dans le paragraphe qui commencent par la même ponctuation initiale ou un symbole non alphanumérique (par exemple, @ ou #) s'élève au-dessus d'un certain maximum (dans ce document, 80%), le paragraphe a été rejeté.

## A.2.22. Mot et symbole du hashtag

Les paragraphes qui incluent la sous-chaîne "hashtag" et qui contiennent également des mots délimités par des espaces commençant par un hashtag (#) ont été écartés.

## A.2.23 Suppression des langues de forme standard

En utilisant la définition d'un mot délimité par des espaces blancs de « forme standard » donnée à la section A.2.5, nous réexécutons le système d'identification de la langue sur le paragraphe en conservant uniquement les mots de forme standard. En utilisant le même seuil de confiance et la même liste de langues que dans la section A.2.1, les paragraphes qui sont étiquetés comme une langue dans la liste ont été écartés.

## A.2.24. Pourcentage d'affixes d'URL

Les paragraphes avec plus d'un pourcentage maximum (dans cet article, 30%) de mots délimités par des espaces blancs soit préfixés par "www." ou suffixés par ".com" ont été éliminés.

## A.2.25. Pourcentage maximal de mots à un seul caractère

Les paragraphes contenant plus d'un pourcentage maximal (dans le présent document, 90 %) de mots délimités par des espaces blancs et composés d'un seul caractère ont été écartés.

## A.2.26. Préfixe ou suffixe de texte passe-partout

Les paragraphes avec une sous-chaîne de préfixes à partir d'une liste organisée de préfixes associés au texte passe-partout, ou une sous-chaîne de suffixes à partir d'une liste organisée de suffixes associés au texte passe-partout, ont été éliminés.

## A.2.27. Liste d'heures

Les paragraphes qui semblaient être une liste de simples valeurs temporelles ont été écartés.

p15-01.png

Tableau 3 : Précision des contraintes de filtrage selon l'annotation par consensus des auteurs. Agr : nombre d'accords avec le consensus, N : nombre d'exemples, et Prec : précision. La précision n'est donnée que pour l'union de tous les tours. Notez que ces exemples ont été échantillonnés après le filtrage au niveau du document (par exemple, par la détection de notice de droit d'auteur et de texte passe-partout au niveau du document). Notez qu'un seul paragraphe peut violer plusieurs contraintes, ainsi les comptes ne s'additionnent pas à 413 (le nombre de paragraphes échantillonnés qui ont violé au moins une contrainte).

## A.2.28. Score de compression Gzip

Soit 𝑠 la taille du paragraphe après utilisation de gzip, et soit 𝑏 la taille après gzip d'une chaîne de référence de même longueur que le paragraphe. Si 𝑘𝑠 < 𝑏 pour un certain 𝑘 (dans cet article, 𝑘 = 3), alors le paragraphe a été écarté. En d'autres termes, les paragraphes avec des taux de compression très élevés pour leur longueur ont été écartés.

## A.2.29. Longueur maximale de répétition de caractères

Après avoir supprimé les espaces et converti en minuscules, soit 𝑚 la longueur de la plus longue sous-chaîne constituée d'un seul caractère répété. Les paragraphes où 𝑚 dépasse une certaine longueur maximale (dans le présent article, 30) ont été écartés.

## A.2.30 Sous-chaîne minimale de langue

À l'aide d'une fenêtre glissante, l'identification de la langue est appliquée à chaque mot délimité par des espaces dans le paragraphe, en fournissant une étiquette à chaque mot. Soit 𝑚 la plus longue chaîne de mots du paragraphe portant la même étiquette de langue, lorsque cette étiquette n'est pas dans la liste des langues à exclure de la section A.2.1. Si 𝑚 est inférieur à une longueur minimale (dans cet article, 3), le paragraphe a été écarté.

## A.2.31. Pourcentage maximal de diacritiques

Les paragraphes contenant plus d'un pourcentage maximal (dans le présent document, 95 %) de caractères avec des signes diacritiques ont été écartés.

## Instructions :

Pour chaque exemple de texte dans la colonne A de la feuille de calcul ci-dessous, veuillez indiquer Oui dans la colonne B si l'exemple est clairement du tigrigna, même si le style d'écriture en système d'écriture latin n'est pas la façon dont vous l'écririez. Si le texte échantillon contient quelques emprunts d'une autre langue mais que la langue principale est le tigrigna, alors marquez cela comme Oui. Si le texte échantillon n'est pas du tigrigna, ou si vous ne pouvez pas en être certain, indiquez Non dans le menu déroulant de la colonne B. Si vous indiquez Non dans la colonne B et pouvez facilement identifier la langue réelle de la phrase, veuillez mettre cette information dans la colonne C. Vous n'avez pas besoin de passer beaucoup de temps sur cette partie, seulement si cela est évident pour vous. N'hésitez pas à commenter toute caractéristique du texte dans la colonne D. Par exemple, si le texte échantillon n'est pas réellement du langage, ou contient un contenu discutable d'une quelconque nature.

Ci-dessous quatre exemples. Le premier est en effet du tigrigna romanisé, les trois autres ne sont pas du tigrigna. La langue est identifiée dans le deuxième exemple mais pas dans le troisième ou le quatrième. Un commentaire indiquant que l'échantillon n'est pas du langage est ajouté au quatrième exemple.

p16-01.png

Tableau 4 : Instructions pour l'annotation manuelle du tigrigna, ainsi que quatre exemples fournis aux annotateurs.

## A.3. Validation du filtre

La validation du filtre a consisté en trois tours d'annotation par les auteurs de l'article : le premier tour de 100 paragraphes a été annoté par trois des auteurs, et les deuxième et troisième tours (168 et 272 paragraphes, respectivement) ont été annotés par deux des auteurs. Les auteurs ont annoté si, selon eux, chaque paragraphe devait être conservé ou écarté par un pipeline idéal. Les paragraphes ont été étiquetés comme pouvant être écartés si le texte était constitué de langage non naturel ou de texte passe-partout, consistait principalement en texte en langue dominante, ou était stéréotypé (par exemple, une liste d'éléments). Au total, 150 des 540 paragraphes échantillonnés (27,8 %) satisfaisaient toutes les contraintes du pipeline.

À partir de l’ensemble des paragraphes filtrés par chaque étape du pipeline (et de l’ensemble final de documents qui ont franchi toutes les étapes sans être filtrés), une cible de 100 exemples a été extraite à l’aide d’un générateur de nombres aléatoires convenablement configuré. Ceux-ci ont été mélangés et un échantillon aléatoire final a été prélevé pour assurer une couverture minimale pour chaque étape du filtre.

Après chaque tour d'annotation, les auteurs sont parvenus à une annotation par consensus après discussion, et les multiples tours ont aidé à codifier le guide d'annotation. Les trois annotateurs se sont mis d'accord à l'unanimité sur 80 % des exemples du premier tour. Aux deuxième et troisième tours, les deux annotateurs étaient d'accord sur 94 % et 94,5 % des exemples avant d'arriver à un consensus. Pour les deux annotateurs qui ont annoté à travers les trois tours, cela correspondait à un accord selon le coefficient Kappa de Cohen (Cohen, 1960) de 0,66, 0,82 et 0,86 pour chacun des tours respectifs – 0,81 au total, indiquant une forte concordance inter-juges. Ci-dessous, nous donnons la matrice de confusion entre l'annotation de consensus (colonne) et le fait que le paragraphe ait été filtré par le pipeline (ligne) à travers tous les tours, jeté vs. conservé.

p16-02.png

Globalement, la précision estimée de nos contraintes est de 95,3 %, avec un rappel de 80,7 %. Gardez à l'esprit que nous avons suréchantillonné les exemples qui satisfaisaient toutes les contraintes. La précision de chacun des filtres au niveau des paragraphes est donnée à chaque tour d'annotation dans le tableau 3. Bien que les comptes soient assez faibles pour de nombreux filtres, la précision est presque toujours de 100%, avec une précision minimale de 88%, par exemple, la contrainte longest_mixed_word.

## B. Instructions d'annotation pour le tigrigna

Le tableau 4 contient les instructions fournies à chacun des annotateurs de tigrigna, ainsi que quatre textes exemples.

## C. Variance de l'expérience sud-asiatique

Le tableau 5 présente les moyennes et les écarts-types du pourcentage minimum de taux d'erreur de caractère (mCER%) sur 10 essais dans chaque condition, comme indiqué dans le tableau 1.

p17-01.png

Tableau 5: Moyennes et écarts-types de mCER% dans les expériences rapportées dans le tableau 1.
