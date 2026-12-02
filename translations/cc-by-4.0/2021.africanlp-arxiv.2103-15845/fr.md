> Machine translation (fr) of "Text Normalization for Low-Resource Languages of Africa" by Andrew Zupon, Evan Crew, Sandy Ritchie, https://arxiv.org/abs/2103.15845, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Normalisation de texte pour les langues à faibles ressources d'Afrique

Andrew Zupon, Evan Crew, Sandy Ritchie

**Affiliations**  
Andrew Zupon∗  
Evan Crew  
Sandy Ritchie  
University of Arizona  
Google  
Google  
  
  


## Résumé

Les données d'entraînement pour les modèles d'apprentissage automatique peuvent provenir de nombreuses sources différentes, qui peuvent être de qualité douteuse. Pour les langues riches en ressources comme l'anglais, il y a beaucoup de données disponibles, donc nous pouvons nous permettre de jeter les données douteuses. Pour les langues peu dotées en ressources où il y a beaucoup moins de données disponibles, nous ne pouvons pas nécessairement nous permettre d'écarter les données douteuses, au cas où nous nous retrouverions avec un ensemble d'entraînement trop petit pour entraîner un modèle. Dans cette étude, nous examinons les effets de la normalisation de texte et de la qualité des jeux de données pour un ensemble de langues peu dotées d'Afrique — afrikaans, amharique, haoussa, igbo, malgache, somali, swahili et zoulou. Nous décrivons notre normalisateur de texte que nous avons construit dans le cadre Pynini, une bibliothèque Python pour les transducteurs d'états finis, et nos expériences dans l'entraînement de modèles de langage pour les langues africaines en utilisant le Natural Language Toolkit (NLTK), une bibliothèque Python open-source pour le TALN.

## 1 Introduction

Les objectifs de ce projet sont d’étudier les effets de la normalisation des textes et la qualité des ensembles de données open source existants pour un ensemble de langues à faibles ressources en Afrique. Cela implique de construire un normaliseur de texte en utilisant Pynini (Gorman, 2016), une bibliothèque Python open-source pour les grammaires à états finis, et d'entraîner un modèle de langage en utilisant le Natural Language Toolkit (NLTK), une bibliothèque Python open-source pour le TALN. Pour atteindre ces objectifs, nous réalisons des expériences avec ce normaliseur de texte pour répondre à deux questions principales :

Q1. Comment l'inclusion de règles de réécriture spécifiques à la langue dans le normaliseur de texte affecte-t-elle la perplexité du modèle de langage ?

Q2. Peut-on évaluer la qualité d'un ensemble de données en utilisant la proportion de phrases rejetées par le normaliseur de texte comme indicateur ?

L'impact de ce projet est multiple. Les langues choisies pour ce projet comptent plus de 300 millions de locuteurs natifs, dont beaucoup accèdent actuellement à Internet et y accéderont au cours des prochaines années. Leur capacité à communiquer et à accéder à l'information en ligne peut être limitée si leurs langues maternelles ne sont pas prises en charge dans les applications qu'ils utilisent pour accéder à ces informations. Cela présente une épée à double tranchant pour les développeurs et les utilisateurs; le manque de représentation en ligne pour ces langues et bien d'autres signifie qu'il y a un manque de données de langage naturel disponibles. Une grande partie de ce qui existe en ligne pour ces langues à faibles ressources n'est pas non plus représentative de l'utilisation quotidienne de la langue: au lieu de cela, il s'agit principalement d'articles d'actualité et de Wikipédia, de textes religieux, etc. En outre, de nombreuses langues à faibles ressources ont des normes orthographiques contradictoires, allant des changements d'écriture historiques aux nouvelles normes nationales. En passant du temps à comprendre les situations linguistiques et historiques spécifiques de ces langues, nous pouvons développer plus efficacement la technologie pour les soutenir.

## 2 Normalisation du texte

La normalisation de texte est le processus de transformation du texte en une forme canonique unique. La normalisation peut être utilisée pour combiner des mots avec des diacritiques variables (<résumé> vs <resume>), des majuscules (<John> vs <john>), ou des conventions d'orthographe (U.S. <color> vs U.K. <colour>) en une seule forme.

De plus, la normalisation peut être utilisée pour séparer ou supprimer les signes de ponctuation qui peuvent ne pas être pertinents pour la tâche. Pour l'entraînement d'un simple étiqueteur de catégories grammaticales, nous voudrions probablement ne pas distinguer entre la séquence <John arrived.> et <John arrived>, même si la première a un <.> attaché au deuxième token.

Ceci est également utile pour les applications incluant la synthèse vocale de texte, où le texte qui n'est pas composé de mots peut être prononcé différemment selon la langue ou le contexte. Par exemple, la chaîne de texte <$200> peut être prononcée "two hundred dollars" en anglais mais "deux cents dollars" en français. Normaliser ce texte sous la forme canonique appropriée en fonction de la langue peut aider le système à produire la prononciation correcte lorsqu'il rencontre à la fois <$200> et <two hundred dollars>.

## 3 Travaux connexes

Il existe des travaux antérieurs sur la normalisation de texte en général et certains travaux sur la normalisation de texte pour les langues africaines en particulier.

Le normaliseur de texte dans ce travail est basé de manière approximative sur (Chua et al., 2018), qui met en œuvre un système de normalisation de texte dans Thrax, une bibliothèque open-source différente pour les grammaires à états finis.

En plus des travaux généraux sur la normalisation des textes, il y a eu des travaux sur les langues africaines en particulier. Ces travaux comprennent des travaux sur des langues individuelles, comme le yoruba (Asahiah et al., 2017), le swahili (Hurskainen, 2004) et le zoulou (Pretorius et Bosch, 2003), ainsi que des travaux interlinguistiques (Peche et al., 2009). Cependant, une grande partie du travail crosslinguistique se concentre sur les langues d'Afrique du Sud, qui ignore de nombreuses langues qui nous intéressent.

## 4 Langues

Ce projet considère huit langues à ressources limitées d'Afrique. Les langues proviennent de différentes familles linguistiques et de différentes régions géographiques. Le tableau 1 fournit des informations sur ces langues, y compris la famille de langues, le nombre de locuteurs et les pays dans lesquels elles sont principalement parlées.

## 5 Données

Pour toute tâche de NLP, la source des données joue un rôle important. On pourrait utiliser des corpus existants ou créer un nouvel ensemble de données spécifique au projet. Puisqu'un des objectifs de ce projet est d'évaluer la qualité des ensembles de données existants, nous ne créons aucun nouveau corpus.

Pour ce projet, nous avons recherché des ensembles de données qui (1) bénéficieraient d’une normalisation et (2) seraient probablement utiles pour l’apprentissage d’un modèle de langage. Pour ces raisons, nous avons exclu les corpus qui étaient trop propres/manicurés — ne nécessitant pas de normalisation — et les corpus qui étaient simplement des listes de mots — non utiles pour un modèle de langage.

Les sources que nous avons choisies sont Universal Dependencies (UD), la collection de corpus de Leipzig (LCC), le corpus OSCAR (OSCAR), et le corpus An Crúbadán (AC). Nous avons initialement également envisagé UniMorph, mais en raison de la propreté exceptionnelle des données et de leur composition de mots/lemmes uniques, nous avons choisi de l'exclure de nos expériences.

Le tableau 2 résume la disponibilité des données pour chaque langue considérée à partir de chaque source. À l'exception d'An Crúbadán, aucune source ne couvre toutes les langues. Seuls l'afrikaans et l'amharique sont couverts par toutes les sources que nous avons choisi d'inclure.

Les données Universal Dependencies se composent de phrases provenant de diverses sources, annotées avec des informations morphosyntaxiques incluant le lemme, la catégorie grammaticale et les relations de dépendance.

Parce que les données Universal Dependencies sont (généralement) annotées à la main, ces jeux de données sont souvent beaucoup plus petits que les jeux de données provenant des autres sources (qui sont pour la plupart non annotés).

La Leipzig Corpora Collection est une collection de corpora provenant de diverses sources sur le Web, y compris Wikipedia, newswire et d'autres sources Web. Les corpus téléchargeables sont souvent disponibles en différentes tailles et proviennent de différentes sources. Seul l'afrikaans dispose d'un jeu de données pour chaque genre, et le swahili est divisé en deux catégories : swahili (langue individuelle) et swahili (macrolangue). La taille des corpus disponibles varie également considérablement, de 10K phrases (Swahili Newscrawl) à 1M phrases (Afrikaans Web et Mixed).

Le corpus OSCAR est un corpus multilingue de données obtenues par classification linguistique et filtrage du corpus Common Crawl. Les données téléchargeables sont disponibles en version "originale" et "dédupliquée".

An Crúbadán est extrait de diverses sources sur le web, y compris Wikipedia, des traductions de la Bible, des blogs et Twitter. Les données téléchargeables se composent de deux fichiers: un fichier est une liste de mots dans la langue triés par fréquence, le second fichier est une liste de bigrammes de mots dans la langue triés par fréquence.

p03-01.png

Tableau 1 : Langues choisies pour ce projet, y compris leur famille linguistique (approximative), le nombre total approximatif de locuteurs, et les pays principaux où elles sont parlées.

p03-02.png

Tableau 2 : Données disponibles auprès de Universal Dependencies (UD), Leipzig Corpora Collection (LCC), OSCAR (OSCAR), et An Crúbadán (AC).

## 6 Pipeline de projet

Le pipeline de ce projet se compose de deux composants principaux : le normaliseur de texte et le modèle de langage.

## 6.1 Normalisateur de texte

Le normalisateur de texte est écrit en utilisant Pynini, une bibliothèque Python open-source pour les grammaires à états finis (Gorman, 2016). Le normalisateur de texte applique les six étapes suivantes (Chua et al., 2018):

1. Prétraitement agnostique de la langue

2. Filtrage des tokens non valides

3. Application de règles spécifiques à la langue

4. Détacher la ponctuation

5. Suppression des signes de ponctuation isolés

6. Suppression des espaces blancs supplémentaires

Le tableau 3 montre un exemple de dérivation démontrant comment le normalisateur de texte applique ces six étapes à un exemple de phrase en malgache avec un seul mot russe ajouté. Notez qu'en malgache, <@> est une abréviation courante pour <amin'ny> 'avec le'.

## 6.2 Modèle de langage

Le modèle de langage est écrit à l'aide du Natural Language Toolkit (NLTK), une bibliothèque Python open-source pour le traitement du langage naturel (Bird et al., 2009). Le modèle de langage lit la sortie du normalisateur, partitionne les données en partitions d'entraînement et de test (une répartition 80-20), ajuste un modèle de langage aux données et calcule la perplexité moyenne à travers les ngrams.

p04-01.png

Tableau 3 : Exemple d'application du normalisateur de texte à une phrase en malgache. Les caractères < et > au début et à la fin indiquent les limites du texte et ne font pas réellement partie de la chaîne; ils illustrent l'espace blanc supplémentaire à la fin de la chaîne à l'étape 5.

La perplexité (PP) est l'inverse de la probabilité d'un ensemble de tests, normalisée par le nombre de mots. Pour un ensemble de test W avec un modèle de langage bigram :

p04-02.png

Plus la perplexité est faible, meilleure est la distribution de probabilité pour prédire l'échantillon. Nous avons choisi la modélisation de langage comme tâche et la perplexité comme métrique d'évaluation ici en fonction des données disponibles. D'autres tâches telles que l'analyse syntaxique ou la synthèse vocale nécessitent des données textuelles ou audio annotées. La modélisation de langage ne nécessite aucune donnée étiquetée, ce qui la rend possible compte tenu des données dont nous disposons pour ces langues. Même ainsi, la perplexité a ses inconvénients. Une façon de garantir une perplexité plus faible serait de remplacer toutes les consonnes et voyelles par <C> et <V>, respectivement, ou de remplacer chaque mot par <uh>. Cela réduirait nécessairement la perplexité, mais perdrait des distinctions importantes et utiles dans la langue. Bien que nos expériences utilisent la perplexité comme une métrique d'évaluation, une diminution de la perplexité n'est pas nécessairement une amélioration du modèle. Plutôt, elle nous donne une indication si nos règles spécifiques à la langue sont utilisées, ce qui peut nous informer sur les ensembles de données à inclure plus tard dans le pipeline.

Notre modèle de langage utilise des bigrams et des unigrammes. Avec le filtrage par phrase — Étape 2 du normaliseur de texte, où les phrases entières contenant des tokens invalides sont remplacées par un token de substitution — les phrases rejetées sont filtrées avant le partitionnement des données. Pour traiter les tokens et n-grammes non vus, le modèle de langage utilise le lissage de Laplace (ou add-one) (Manning et al., 2008). Les autres approches de lissage n'ont pas été prises en compte. En fin de compte, nous calculons la perplexité moyenne à travers les ngrams dans la partition de test.

## 7 Expériences

Comme indiqué à la section 1, nos expériences sont conçues pour répondre à deux questions :

Q1. Comment l'inclusion de règles de réécriture spécifiques à la langue dans le normaliseur de texte affecte-t-elle la perplexité du modèle de langage ?

Q2. Peut-on évaluer la qualité d'un ensemble de données en utilisant la proportion de phrases rejetées par le normaliseur de texte comme indicateur ?

Pour répondre à la question Q1, nous comparons un normaliseur de base — celui qui inclut uniquement les étapes indépendantes de la langue — avec un normaliseur expérimental — celui qui ajoute les règles spécifiques à la langue.

Si la perplexité diminue entre les normaliseurs de base et expérimentaux, alors les règles spécifiques à la langue ont eu un effet. Sur la base des résultats préliminaires, la perplexité semble être à peu près linéaire par rapport au nombre de ngrams, ces expériences tiennent également compte de la diminution relative de la perplexité. Cela nous permet de comparer les expériences entre les langues et les ensembles de données, même lorsque la taille de ces ensembles de données varie. Nous pouvons ensuite comparer ce changement relatif avec nos autres expériences pour voir quelles règles ou ensembles de données spécifiques à la langue ont apporté une plus grande contribution.

Pour répondre à Q2, nous considérons le nombre de phrases acceptées et rejetées par le normalisateur.

C'est-à-dire que nous comptons combien de phrases l'étape 2 du normaliseur de texte basé sur les phrases rejette. Plus la proportion de phrases rejetées est élevée, plus le jeu de données risque d'être bruyant. Une mise en garde est que cette proportion est un reflet de la façon dont nous définissons les séquences valides/invalides. Par exemple, nous avons choisi de limiter la longueur des séquences de chiffres pour interdire les nombres extrêmement longs. Ce n'est pas une solution parfaite, mais elle permet de limiter l'espace des séquences valides à des fins expérimentales. Compte tenu de la proportion de phrases rejetées, nous pouvons évaluer quelles langues et quels corpus ont des données qui pourraient être plus utiles pour une tâche future.

Les sections suivantes traitent des expériences spécifiques à la langue que nous avons menées, suivies d'une discussion des résultats des expériences spécifiques à la langue et de la qualité des ensembles de données.

## 7.1 Sur-différenciation de l'amharique

L'amharique est la seule langue de notre ensemble qui n'utilise pas principalement une orthographe basée sur le latin, mais plutôt l'abugida ge'ez (Comrie, 2009). L'amharique a hérité cette orthographe de la langue guèze — une langue sud-sémitique étroitement apparentée, encore utilisée comme langue liturgique.

p05-01.png

p05-patch01.png

Pour la présente expérience, nous réduisons la surdifférenciation des graphèmes amhariques en fusionnant les différentes séries de graphèmes pour /h/, /ts/ et /ʔ/ en une série chacune. Cette expérience choisit la variante la plus préférée sur la base des enquêtes de Menuta. Les différentes séries de graphèmes pour chacun de ces phonèmes et la variante préférée sont indiquées dans le tableau 4. Les travaux futurs pourraient plutôt envisager la variante la plus couramment utilisée sur la base d'une analyse textuelle.

p05-02.png

Tableau 4: phonèmes amhariques avec la série de graphèmes préférée et d'autres séries de graphèmes, basés sur des enquêtes par Menuta (2016).

## 7.2 Césure en zoulou

En tant que langue bantoue, le zoulou possède un système riche de classes nominales et de classificateurs nominaux qui les accompagnent. Les classificateurs de noms sont généralement écrits joints au mot suivant, comme dans <isiZulu> 'langue zouloue'. En revanche, avec les emprunts initiés par une voyelle, un trait d'union est parfois inséré entre le classificateur et le nom, comme dans <i-Afrika> 'Afrique'. Cependant, l'utilisation d'un trait d'union ici est incohérente. Par exemple, la page Wikipédia en langue zouloue sur l'Afrique est intitulée <i-Afrika>, sans trait d'union, mais inclut <i-Afrika> dans le corps du texte. Notre expérience vise à unifier ces formes en supprimant les traits d'union entre les classificateurs nominaux et les mots commençant par une voyelle.

## 7.3 Substitution et abréviation en malgache

Nos expériences malgaches évaluent la normalisation de deux phénomènes distincts. Tout d'abord, l'orthographe officielle malgache inclut le graphème <n̈> (Biddulph, 1997). En raison de la rareté de ce graphème, il n'est pas fréquemment disponible sur les claviers d'ordinateur ou de téléphone portable. Au lieu de cela, les locuteurs malgaches le remplaceront par <ñ>, qui est beaucoup plus communément disponible. Deuxièmement, les locuteurs malgaches utilisent souvent l'abréviation <@> pour le mot commun <amin'ny> 'avec le'.

Pour nos expériences, nous remplaçons toutes les occurrences de <ñ> par <n̈> et remplaçons toutes les occurrences de <@> autonome — c'est-à-dire ne faisant pas partie d'adresses e-mail et autres — par la forme complète <amin'ny>.

## 7.4 Contractions en afrikaans

L'afrikaans possède trois mots commençant par une apostrophe : <'n>, <'t> et <'k>. <'n> est l'article indéfini et n'a pas de forme plus longue. <'t> et <'k> sont des contractions des mots <het> 'il' et <ek> 'je'. Le fait d'avoir à la fois des formes contractées et non contractées dans les données pourrait augmenter la perplexité du modèle de langage. Cette expérience examine l'expansion des contractions <'t> et <'k> en leurs formes complètes <het> et <ek>.

## 7.5 Normes orthographiques du haoussa et de l'igbo

Le haoussa et l'igbo ont tous deux plusieurs normes orthographiques, nous effectuons donc le même type d'expérience sur les deux langues.

p06-patch01.png

L'igbo utilise officiellement l'alphabet Ọnwụ, développé au début des années 1960 (Awde et Wambu, 1999). En raison de lacunes apparentes de l'alphabet Ọnwụ pour noter les signes diacritiques de marquage tonal sur les machines à écrire et les ordinateurs, le nouvel alphabet standard a été développé en 1976 (Oluikpe, 2014). Le nouvel alphabet standard remplace <ọ> de l'Ọnwụ par <ö>, <ụ> par <ü>, et <ṅ> par <ñ>.

Nos expériences pour ces deux langues impliquent de normaliser chaque langue selon ses deux normes respectives, soit en normalisant tout selon la norme Niger/Nigeria pour le haoussa, soit selon la norme de l'Alphabet Ọnwụ/Nouveau Standard pour l'igbo. Le résultat final sera un ensemble de données qui suit uniformément l'une ou l'autre norme, pour chaque langue.

## 7.6 Qualité de l'ensemble des données somaliennes et swahili

Toutes les langues que nous considérons n'ont pas de règles de réécriture spécifiques à la langue. Le somali et le swahili ont des orthographes relativement simples, et nos recherches à ce stade ne suggèrent aucune expérience de normalisation évidente pour ces langues. Dans ce cas, nous sommes toujours intéressés par la qualité des ensembles de données disponibles pour le somali et le swahili et nous exécutons donc toujours le normalisateur de texte sur eux.

## 8 Résultats de règles spécifiques à la langue

Le tableau 5 montre les résultats de nos expériences de règles spécifiques à la langue sur la perplexité du modèle de langage. Les tendances observées pour les règles spécifiques à la langue sont les suivantes :

Amharique La réduction de la surdifférenciation des graphèmes réduit la perplexité pour tous les jeux de données testés.

Zoulou La suppression des traits d'union entre les classificateurs de noms et les emprunts commençant par une voyelle réduit la perplexité pour tous les ensembles de données testés.

Malgache Aucune variation de la perplexité pour le corpus LCC-wiki (aucune occurrence de <@> isolé et seulement trois de <ñ> dans les phrases rejetées). Diminution de la perplexité dans les corpus LCC-web et OSCAR.

Cette variabilité pourrait être due à la nature informelle des phénomènes que nous avons examinés. Les abréviations informelles comme <@> peuvent ne pas apparaître sur Wikipédia, mais elles peuvent être plus probables dans les sources diverses trouvées dans les corpus LCC-web et OSCAR.

Afrikaans Aucun changement dans la perplexité pour les corpus UD, LCC-mixed-10K, LCC-web-10K et LCC-wiki-10K. Une fois que nous augmentons à 30K pour ces corpus LCC, nous constatons une légère diminution de la perplexité. Nous observons une diminution de la perplexité pour les corpus OSCAR, LCC-news et LCC-newscrawl, même pour les corpus 10K.

Comme pour le malgache, certaines de ces différences pourraient être dues à la nature des contractions en afrikaans et aux domaines des ensembles de données. L'ensemble de données UD afrikaans est composé de documents juridiques. Si les contractions sont informelles, il ne devrait pas être surprenant que nous ne les rencontrions pas dans les données de l'UD. Nous trouvons des contractions dans les corpus 10K news et newscrawl, mais pas dans le corpus 10K web. Si les actualités sont écrites dans un langage plus formel et les sources web sont moins formelles, nous nous attendrions à un schéma inverse.

p06-patch02.png

Enfin, nous observons la différence de perplexité relative de chaque expérience par rapport à la médiane. Cette valeur peut nous indiquer quelles expériences font plus de travail par rapport aux autres. Nous constatons que nos expériences en amharique, zoulou et malgache tendent à avoir une diminution relative de la perplexité plus grande que la médiane, tandis que l'afrikaans, le haoussa et l'igbo ont une diminution relative de la perplexité moins importante que la médiane.

p07-01.png

Tableau 5 : Résultats des expériences de normalisation sur la perplexité. Les valeurs en gras pour la source de données indiquent des conditions où la diminution relative de la perplexité était supérieure à la diminution médiane de la perplexité. Les valeurs en italique pour la source de données indiquent des conditions où il n'y avait pas de diminution de la perplexité.

## 9 Résultats de qualité des ensembles de données

Le tableau 6 présente les résultats de nos expériences sur la qualité des ensembles de données pour chaque condition expérimentale. Le tableau 7 présente un résumé de ces résultats regroupés par source de données.

Les tendances observées pour chaque source de données sont les suivantes. UD montre une très faible proportion de phrases rejetées. Cela est probablement dû au fait que UD est une donnée très propre. LCC montre une proportion plus élevée de phrases rejetées, variant selon le genre. Les données LCC newscrawl ont la plus faible proportion de rejets parmi les genres LCC, et les données LCC wiki ont la proportion la plus élevée. OSCAR présente une proportion plus élevée et variable de phrases rejetées. Le corpus OSCAR somalien avait la plus forte proportion de phrases rejetées de tous les ensembles de données que nous avons examinés (95,53%). AC n'a été utilisé que pour Hausa et Igbo, donc les statistiques pourraient ne pas être très informatives.

Toutefois, les données de l’AC semblent avoir une proportion de rejets plus élevée que toutes les autres sources de données, à l’exception d’OSCAR et de LCC-wiki.

Nous observons également la variabilité au sein de chaque source de données. Par exemple, nous avons constaté que les données wiki LCC avaient le plus de rejets parmi les genres LCC. Cependant, lorsque nous examinons chaque langue, nous constatons que les résultats wiki LCC pour l'afrikaans, le somali et le swahili se situent dans une fourchette allant d'un peu plus de dix pour cent jusqu'au milieu de la dizaine. Les résultats LCC wiki pour le yoruba, l'amharique et le malgache — tous au-dessus de 29 % de rejet — font grimper la moyenne et la médiane de LCC wiki. De même, les résultats OSCAR pour le malgache et l'afrikaans se situent également dans une fourchette légèrement supérieure à dix pour cent, tandis que le yoruba et le somali font augmenter la moyenne et la médiane globale d'OSCAR.

## 10 Travaux futurs & Conclusion

Sur la base de nos résultats, plusieurs pistes de travail futur peuvent être identifiées.

Tout d'abord, nous observons que certains ensembles de données n'ont montré aucun changement de perplexité entre la condition de base et la condition expérimentale, tandis que d'autres ensembles de données pour la même langue en montrent (par exemple, l'afrikaans). En regardant plus en profondeur, nous voyons que le genre ou le style des données et le type de changement que nous apportons jouent un rôle important. Pour l'afrikaans, les contractions <'t> et <'k> sont informelles. Ainsi, nous ne devrions pas nous attendre à trouver de nombreuses occurrences de ces mots dans un corpus de documents juridiques, ce qui est exactement ce que nous voyons avec les données de l’Afrikaans UD. Prendre en compte le genre/domaine des données peut aider à informer si les modifications spécifiques à la langue seront efficaces pour normaliser les données.

p08-01.png

Tableau 6 : Phrases retenues et rejetées de chaque source de données pour chaque langue. Pour l’amharique, le malgache et l’afrikaans, seul un sous-ensemble des données OSCAR a été utilisé en raison de contraintes informatiques.Les données OSCAR étaient limitées à 10 000 lignes, chaque ligne étant composée d’une ou plusieurs phrases.

p08-02.png

Tableau 7 : Pourcentage moyen et médian des phrases rejetées pour chaque source de données.

Deuxièmement, nous n'avons vu aucun changement dans la perplexité pour les expériences Hausa ou Igbo. Encore une fois, cela dépend des sources de données. Pour ces deux langues, nous n'avons utilisé que les données d'An Crbadn. Cependant, ces deux langues ont une Wikipédia, donc les travaux futurs pourraient l'utiliser pour potentiellement créer un ensemble de données plus représentatif. Cependant, l'un des objectifs de ce projet était d'étudier les ensembles de données existants, c'est pourquoi nous n'avons pas utilisé Wikipédia pour créer nos propres corpus haoussa ou igbo au départ.

Troisièmement, bien que nous sachions que l'utilisation de la perplexité pour évaluer le modèle de langage ici était précaire, nos résultats suggèrent un nouveau cas d'utilisation. Même si nous ne savons pas si le changement de perplexité est meilleur ou pire, nous pouvons toujours l’utiliser pour déterminer si nos changements ont été appliqués ou non. Rappelons les cas du haoussa et de l'igbo, où nos règles spécifiques à la langue — aussi bien intentionnées fussent-elles — n'ont rien donné. Cette métrique peut être utilisée comme première étape dans l'évaluation de l'utilité d'un ensemble de données pour une tâche en aval. Si l'objectif est de reproduire la manière dont les locuteurs d'une langue tapent réellement, alors peut-être que l'utilisation de documents juridiques ou de textes religieux comme données d'entraînement ne donnera pas les résultats souhaités.

En conclusion, le présent document traite de trois thèmes principaux. Tout d'abord, la normalisation des textes est importante, en particulier pour les langues à faibles ressources avec des millions de locuteurs. Deuxièmement, l'analyse linguistique est une partie importante de la normalisation du texte. Sans elle, nous ne pourrions pas mettre en œuvre les règles de normalisation spécifiques à la langue décrites ci-dessus. Cela est particulièrement important pour les langues africaines, qui présentent des complexités que l'on ne trouve pas couramment dans les langues plus étudiées, par exemple, d'Europe, telles que les multiples orthographes standard. Troisièmement, les ensembles de données open source existants peuvent aider à éclairer les décisions de conception pour la technologie des langues à faibles ressources.

## Notes

* Travail effectué en tant que stagiaire chez Google.

1 Les graphèmes et les chaînes de texte sont représentés ici entre <crochets angulaires>.

2 Bien que nos résultats sur certaines langues suggèrent que ce serait une bonne étape suivante.

3 https://universaldependencies.org/

4 https://wortschatz.uni-leipzig.de/en/

5 OSCAR-corpus.com

6 crubadan.org

7 https://unimorph.github.io/

8 Version 2.6, publié le 02020.05.15.

9 OSCAR est en constante expansion. Les données utilisées pour ce projet ont été téléchargées le 2020.09.09.

10 Le code de ce projet se trouve à l'adresse https://github.com/googleinterns/text-norm-for-low-resource-languages.

11 Cette étape transforme le texte en minuscules, applique la normalisation Unicode NFC et applique les règles universelles du langage (par exemple, en remplaçant tous les caractères de type apostrophe par APOSTROPHE).

Unicode NFC (Normalization Form C) est une décomposition canonique suivie d'une composition canonique. Cela prendra un graphème comme <ó>, le décomposera en <o>+< ´>, puis le recombinera en <ó>. Ceci est utile car certains graphèmes sont un seul caractère Unicode et d'autres graphèmes d'apparence identique sont plusieurs caractères Unicode composés, donc <ó> ̸ = <ó> à chaque fois.

12 Cette étape rejette les phrases entières qui contiennent des tokens non valides pour la langue. Les tokens valides se composent d'une ponctuation initiale facultative, suivie de caractères alphanumériques, suivie d'une ponctuation finale, ainsi que de certaines heures, sous forme limitée, de grands nombres et d'adresses Web / e-mail. Cette approche est subjective, et manquera sans doute certains jetons valides, mais nous voulons être conservateurs dans ce que nous autorisons.

13 Nous conservons notamment l'APOSTROPHE (') et le HYPHEN (-), qui peuvent être comptés comme graphèmes dans certaines langues.

14 Plus d'un seul espace entre les jetons

15 Par exemple, la perplexité des ensembles de données LCC 30K est environ deux fois plus élevée que celle des ensembles de données LCC 10K. Nous voulons pouvoir les comparer même avec cette différence brute.

16 Dans notre cas, nous autorisons jusqu'à six chiffres (avec des séparateurs de chiffres) suivis d'un maximum de quatre décimales.

17 (Menuta, 2016) mentionne l’analyse textuelle pour le cas de [ts], mais ne fournit pas suffisamment de détails dans l’ensemble pour l’utiliser ici.

18 https://zu.wikipedia.org/wiki/IAfrika, as of 02020.09.10

19 Le graphème <n̈> ne se trouve que dans environ sept langues et dans le nom du groupe Spın̈al Tap.

20 Les formes complètes et contractées peuvent présenter des différences de registre ou de sémantique, semblables à l'anglais « it is » versus « it's ».

## Références

Franklin Oladiipo Asahiah, Odetunji Ajadi Odejobi, and Emmanuel Rotimi Adagunodo. 2017. Restoring tone-marks in standard Yorùbá electronic text: improved model. Computer Science, 18.

Nicholas Awde and Onyekachi Wambu. 1999. Igbo-English, English-Igbo Dictionary and Phrasebook. Hippocrene Books.

Joseph Biddulph. 1997. An Introduction to Malagasy: The Language of Madagascar. J. Biddulph.

Steven Bird, Ewan Klein, and Edward Loper. 2009. Natural language processing with Python: analyzing text with the natural language toolkit. " O'Reilly Media, Inc.".

Mason Chua, Daan van Esch, Noah Coccaro, Eunjoon Cho, Sujeet Bhandari, and Libin Jia. 2018. Text normalization infrastructure that scales to hundreds of language varieties. In Proceedings of the 11th edition of the Language Resources and Evaluation Conference.

Bernard Comrie. 2009. The world's major languages. Routledge.

Florian Coulmas. 1999. The Blackwell encyclopedia of writing systems. Wiley-Blackwell.

Kyle Gorman. 2016. Pynini: A Python library for weighted finite-state grammar compilation. In Proceedings of the SIGFSM Workshop on Statistical NLP and Weighted Automata, pages 75–80, Berlin, Germany. Association for Computational Linguistics.

Arvi Hurskainen. 2004. Swahili language manager: A storehouse for developing multiple computational applications. Nordic Journal of African Studies, 13(3):363–397.

Christopher D Manning, Hinrich Schütze, and Prabhakar Raghavan. 2008. Introduction to information retrieval. Cambridge university press.

Fekede Menuta. 2016. Over-differentiation in Amharic orthography and attitude towards reform. The Ethiopian Journal of Social Sciences and Language Studies (EJSSLS), 3(1):3–32.

Esther N Oluikpe. 2014. Igbo language research: Yesterday and today. Language Matters, 45(1):110–126.

M Peche, MH Davel, and E Barnard. 2009. Development of a spoken language identification system for South African languages. SAIEE Africa Research Journal, 100(4):97–103.

Laurette Pretorius and Sonja E Bosch. 2003. Computational aids for Zulu natural language processing. Southern African Linguistics and Applied Language Studies, 21(4):267–282.
