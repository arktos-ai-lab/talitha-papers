> Machine translation (fr) of "Getting Close to Cloze: Investigating Language Model and Human Cloze-test Performance in Afrikaans" by Susan Lotz, Rik van Noord, Gertjan van Noord, https://aclanthology.org/2026.rail-1.11/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Se rapprocher de Cloze: Étude du modèle de langage et de la performance du test de cloze humain en afrikaans

Susan Lotz, Rik van Noord, Gertjan van Noord

**Affiliations**  
Susan Lotz♢♠, Rik van Noord♢, Gertjan van Noord♢  
♢CLCG, University of Groningen; ♠SU Language Centre, Stellenbosch University  


## Résumé

Les modèles capables d'estimer automatiquement la lisibilité d'un texte donné sont une ressource précieuse pour toute langue. Il existe cependant de nombreuses langues pour lesquelles de tels modèles ne fonctionnent pas bien ou n'existent tout simplement pas encore. Dans cet article, nous posons les bases du développement d'une application de haute qualité pour l'afrikaans en faisant compléter par des modèles de langage (LM) uniquement encodeurs une série de tests de cloze déjà complétés par des humains. Une forte corrélation entre la performance de cloze-test des humains et un LM est une indication que le LM pourrait éventuellement servir de proxy pour les participants humains. Nous montrons que la sortie des modèles entraînés sur (certains) Afrikaans est raisonnablement bien corrélée avec les réponses humaines, soulignant le potentiel des LM à être utilisés dans l'évaluation automatique de la lisibilité. Une analyse plus fine confirme que la corrélation n'est pas seulement entraînée par quelques classes de mots fortement corrélées, mais répartie relativement uniformément sur toutes les classes de mots. Nous établissons en outre au moyen d'une évaluation manuelle que, dans les cas où la performance des tests de cloze des humains et d'un LM corrèlent fortement parce que les deux avaient tort, les réponses du LM tendent à être plus éloignées que les réponses humaines pour les mêmes éléments de cloze. Il est remarquable que le modèle présentant la meilleure corrélation, afRoBERTa (r=0,62 ; ρ de Spearman=0,62), ne soit ni le modèle le plus précis ni le plus grand, mais un modèle entraîné uniquement sur l'afrikaans, ce qui montre l'avantage des petits LM monolingues par rapport aux grands modèles multilingues pour des usages spécifiques.

## Mots-clés

cloze tests, lisibilité, surprisal, modèles de langage, Afrikaans

## 1. Introduction

Les auteurs souhaitent que leurs lecteurs lisent leurs textes. Les lecteurs préfèrent lire des textes qu'ils peuvent comprendre relativement facilement. L'évaluation de la lisibilité indique à quel point un texte serait lisible pour un certain public, aidant ainsi à relier les lecteurs avec des textes à un niveau approprié. Dans la recherche traditionnelle sur la lisibilité, les tests de cloze ont été utilisés comme mesure pour déterminer la lisibilité d'un texte donné (Taylor, 1953), avec plusieurs études montrant de fortes corrélations entre les scores de cloze et les scores de test de compréhension traditionnels (Bormuth, 1967, 1968; Kamalski, 2007; Gellert et Elbro, 2013). Les tests Cloze demandent aux participants de remplir des mots qui ont été laissés de côté dans un texte à certains intervalles. La mesure dans laquelle les participants réussissent cette tâche donne une indication de la lisibilité du texte, car elle montre dans quelle mesure le participant a pu préempter le mot suivant (supprimé) (voir la section 2.1 pour plus de détails).

L'évaluation automatique de la lisibilité utilise des mesures automatiques, aujourd'hui principalement des modèles d'apprentissage profond (Wilkens et al., 2024), pour évaluer la lisibilité. Si les tests de cloze visant à déterminer la lisibilité d'un texte pour un certain public humain peuvent être complétés par un modèle de langage (LM) avec une forte corrélation avec les réponses humaines, ce LM pourrait éventuellement servir de proxy pour les participants humains. Une étape habituellement coûteuse et chronophage dans le développement de mesures d'évaluation de la lisibilité pourrait ainsi être réalisée plus facilement, et de grands ensembles de tests de closure automatisés reflétant des réponses proxys fiables pour les langues sous-dotées pourraient devenir plus accessibles.

Certains travaux antérieurs ont déjà utilisé des modèles de langage (LM) pour compléter des tests de cloze. Benzahra et Yvon (2019) ont peut-être été les premiers à étudier la difficulté des tests de cloze au moyen de modèles de langage neuronaux (LM), en utilisant GPT-2 (Radford et al., 2019), mais sans succès. Olney (2022) soutient que GPT-2, étant autorégressif et ne permettant qu'un contexte vers la gauche, n'était pas le meilleur LM neuronal à utiliser pour cette tâche. Par la suite, Olney (2022) a utilisé T5 (Raffel et al., 2020) pour compléter les tests de cloze et a constaté que, dans les trois ensembles de corpus qu’il a étudiés, les prédictions de T5 étaient en corrélation significative avec les scores de cloze humains. En outre, Hofmann et al. (2022) et Shain et al. (2024) ont trouvé des preuves convaincantes de l'utilisation des LM comme proxys du comportement humain dans les tests de cloze. Dans une recherche plus récente, Lopes Rego et coll. (2024) utilisent les LM pour augmenter un modèle cognitif de la lecture, et Sadlier-Brown et coll. (2024) ont constaté que, parmi les 5 LM qu'ils ont étudiés, RoBERTa semblait donner le résultat le plus semblable à l'humain dans les tests de cloze utilisés dans leurs expériences.

Les recherches précédentes se concentraient principalement sur l'anglais, cependant, et il existe de nombreuses autres langues qui bénéficieront d'avoir des modèles d'évaluation de la lisibilité automatique. Dans cet article, nous faisons le premier pas vers la construction d'un tel système pour l'afrikaans, une langue germanique indo-européenne non agglutinante, utilisée par plus de 6,5 millions de locuteurs en Afrique australe. Nous explorons si des LM encodeurs uniquement multilingues ou spécifiques à la langue peuvent compléter avec succès un ensemble de tests de closure en afrikaans destiné à déterminer la lisibilité, précédemment également complété par des participants humains (Lotz et al., à paraître). Ensuite, nous déterminons quel est le résultat du LM qui corrèle le mieux avec les réponses cloze existantes des participants humains, et si cette corrélation peut indiquer la possibilité de développer un modèle adéquat pour prédire la lisibilité. Notre objectif n’est pas de trouver le LM le plus performant dans la tâche de complétion de cloze, mais celui qui corrèle le mieux avec les réponses humaines, deux aspects qui peuvent différer de manière substantielle (Oh et Linzen, 2025).

Contributions Au mieux de nos connaissances, nous sommes les premiers à exécuter des expériences LM sur un ensemble de tests de cloze et à étudier la corrélation avec les réponses humaines pour le même ensemble pour une langue autre que l'anglais. Dans cet article, nous faisons ce qui suit :

1. Nous montrons qu'il existe une corrélation modeste mais claire entre la production de cloze des LM et celle des humains, ce qui met en évidence le potentiel de l'utilisation de tels modèles pour la prédiction automatique de la lisibilité en afrikaans.

2. Nous réalisons une annotation manuelle d'un sous-ensemble de nos données montrant que, dans les cas où la performance des tests de cloze des humains et d'un LM sont fortement corrélées parce que les deux avaient tort, les réponses du LM tendent à être plus éloignées que les réponses humaines pour les mêmes éléments de cloze.

3. Au moyen d’une analyse des parties du discours, nous établissons que la corrélation rapportée n’est pas non plus déterminée uniquement par quelques classes de mots fortement corrélées.

4. Nous constatons que la meilleure corrélation est obtenue pour un modèle relativement petit entraîné uniquement sur l'afrikaans (afRoBERTa), un rappel clair qu'il y a encore un besoin pour de tels LMs monolingues plus petits, malgré le succès récent des grands LMs multilingues.

## 2. Travaux antérieurs

## 2.1. Tests de mots manquants et lisibilité

Le test de cloze, introduit par Taylor (1953) comme critère de lisibilité, a été un instrument important dans l'élaboration de mesures de lisibilité pendant plus de 70 ans. En tant qu'ensemble de données de référence, les résultats humains du test de suppression de mots représentent un benchmark pour la prédiction de la lisibilité qui pourrait être utilisé dans le développement d'applications basées sur des règles telles que les formules classiques (DuBay, 2004 ; François, 2015 ; Jansen et al., 2017), et, plus récemment, pour l'évaluation automatique de la lisibilité, où les systèmes utilisent l'apprentissage automatique (Collins-Thompson, 2014 ; Kleijn, 2018 ; Vajjala et Lučić, 2018 ; Crossley et al., 2019 ; Vajjala, 2022).

Les tests de cloze demandent aux participants de remplir des mots qui ont été laissés de côté dans un texte à certains intervalles (Bormuth, 1967). Les espaces vides peuvent être sélectionnés selon différents critères pour différents tests : chaque n-ième mot peut être supprimé ou des types de mots spécifiques peuvent être effacés (Kobayashi, 2002). Les tests de type cloze sont notés en utilisant la méthode de notation Exacte, où seul le mot original est considéré comme une réponse correcte, ou en utilisant la méthode de notation Sémantique ou Acceptable, où les synonymes et autres mots plausibles peuvent être acceptés comme corrects (Bachman, 1985; O'Toole et King, 2011).

La mesure dans laquelle les participants réussissent à remplir les blancs donne une indication de la lisibilité du texte, car elle montre dans quelle mesure le participant a été capable de préempter le mot suivant (laissé de côté) dans le contexte du texte. Lors de la lecture, les humains préjugent également les mots qui suivent ceux qu'ils lisent réellement, une observation qui conduit Goodman (1967) à décrire la lecture comme un « jeu de devinettes psycholinguistique ». Les lecteurs et les participants au test de cloze comptent donc sur la connaissance de la langue, les indices de mémoire et le contexte pour donner un sens à ce qu'ils lisent ou doivent remplir. La similarité de l'action de remplir un test de cloze et de lecture confère une forte validité de construction au test de cloze (Horton, 1974; Jansen et al., 2017).

Plusieurs études montrent également de fortes corrélations entre les scores de cloze et les scores des tests de compréhension traditionnels (Bormuth, 1967, 1968; Kamalski, 2007; Gellert et Elbro, 2013). Nous avons récemment effectué des travaux sur le développement d'une nouvelle mesure de lisibilité traditionnelle testée empiriquement pour spécifiquement l'afrikaans (Lotz et al., à paraître). Nous n'avons pas été en mesure de proposer une formule fiable utilisant la méthode traditionnelle, et nous adopterons donc des approches plus modernes, dont l'intégration des LM est la prochaine étape, comme indiqué dans le présent document. Nous utiliserons l'ensemble de données de tests de cloze existants, complétés par des humains dans cette étude, pour la recherche actuelle.

## 2.2. Tâches de closure en TAL

En traitement automatique des langues (TAL), une tâche de type cloze s'appuie sur la procédure cloze originale. Il s'agit d'une prédiction de type "remplir les blancs", où un LM doit déduire le(s) mot(s) manquant(s) à partir des mots qui précèdent et suivent les blancs. Les tâches de closure ont été utilisées en TAL de plusieurs manières au cours des 10 dernières années : entre autres comme tests de la capacité d'un système à utiliser le contexte environnant pour choisir un mot manquant approprié (Paperno et al., 2016) ; comme bancs d'essai de compréhension de lecture où un modèle doit remplir un mot manquant dans une question en utilisant les informations d'un passage donné (Hermann et al., 2015) ; comme moyen d'entraîner des LM uniquement encodeurs (Devlin et al., 2019) ; et comme simples invites de type texte à trous pour vérifier quelles connaissances factuelles ou linguistiques ces modèles pré-entraînés semblent avoir stockées (Petroni et al., 2019).

Bien que la tâche de cloze ait été appliquée dans de nombreuses études pour entraîner ou évaluer les LM, elle a été utilisée moins souvent de la manière dont les tests de cloze sont habituellement présentés aux humains, en particulier dans des langues autres que l'anglais. Un exemple d'une telle étude est celle de Puccinelli et al. (2021), qui utilisent des LM de type encodeur uniquement pour passer un test de type cloze en italien, généralement destiné aux nouveaux étudiants universitaires afin d'évaluer leur niveau de départ. Ils ont constaté que les LM pouvaient réussir de tels tests, mais ils n'ont pas corrélé la performance humaine avec celle des LM. Leur configuration différait également des tests de cloze de notre étude en ce sens que les participants devaient choisir parmi une liste de mots présélectionnés. Un autre exemple est une étude de Nikiforova et coll. (2020), qui utilisent un ensemble de tests de cloze russes (Laurinavichyute et coll., 2017) complétés à l’origine par des humains pour étudier comment les LM sélectionnés se comportent dans la tâche de prédire le mot suivant, compte tenu du corpus. La tâche originale de cloze pour les répondants humains était de prédire successivement les mots suivants pour chaque contexte dans le test de cloze. Aucune corrélation entre la performance des humains et des modèles de langage n'a été calculée, bien que les auteurs aient utilisé les attentes réelles des humains concernant le mot suivant pour une séquence donnée, telles que reflétées dans les résultats de cloze, comme vérité terrain pour évaluer la sortie des modèles de langage.

Notre travail Dans notre recherche, nous appliquons la tâche de cloze telle qu'utilisée à l'origine pour les participants humains, les LM devant compléter exactement le même ensemble de cloze-test. Au lieu d'avoir un seul élément de cloze par phrase, l'ensemble de tests de cloze que nous utilisons contient plusieurs éléments de cloze par phrase. Nous croyons que nous sommes les premiers à utiliser des LM pour compléter un ensemble de tests de cloze conçus pour des participants humains en afrikaans, et que nous sommes les premiers à corréler la performance humaine à celle des LM pour une langue autre que l'anglais.

## 2.3. Ressources de TAL pour l'afrikaans

L'afrikaans est une langue africaine indigène (Kotzé, 2018; PanSALB, 2021), ayant évolué à partir des dialectes néerlandais du 17e siècle en contact avec plusieurs langues indigènes et étrangères parlées à la colonie du Cap, à l'extrémité sud de l'Afrique, à partir du milieu du 17e siècle (Davids, 1994; Conradie et Coetzee, 2014). C'est l'une des 12 langues officielles d'Afrique du Sud et est utilisée par plus de 6,5 millions de locuteurs en Afrique australe. D'un point de vue du TAL, l'afrikaans est considéré comme une langue peu dotée (Dirix, 2023 ; Eiselen et Gaustad, 2023), avec Joshi et al. (2020b) le classant dans la catégorie « rising star », le troisième niveau de leur classification des langues en six points, dans laquelle 0 représente les langues exceptionnellement peu dotées et 6 représente les langues qui bénéficient de chaque percée en TAL.

Un travail fondamental pour le TAL en afrikaans a en effet été réalisé : le Centre sud-africain pour les ressources linguistiques numériques (SADiLaR Language Resource Repository) héberge, entre autres ressources, des corpus textuels lemmatisés, étiquetés en POS et analysés morphologiquement, le corpus parallèle anglais–afrikaans Autshumato (McKellar, 2022) et un LM basé sur RoBERTa qui a été entraîné exclusivement sur l'afrikaans (Eiselen, 2023). L’afrikaans a également été inclus dans plusieurs LM multilingues (Conneau et al., 2020; Alabi et al., 2022; Dossou et al., 2022; Adebara et al., 2023). Un treebank en dépendances pour l'afrikaans, AfriBooms (Augustinus et al., 2016), a été développé, permettant le développement de la tokenisation automatique, de l'étiquetage POS, de la lemmatisation et de l'analyse en dépendances (Qi et al., 2020), et le VivA Corpus Portal rend plusieurs corpus d'afrikaans disponibles pour des recherches en ligne (Virtuele Instituut vir Afrikaans (VivA)). Quelques travaux initiaux ont été menés sur l'impact de la rareté des données sur un modèle génératif de questions-réponses (QA) pour l'afrikaans (Moape et al., 2025), et l'afrikaans a été inclus dans l'évaluation QA multilingue du banc d'essai BELEBELE (Bandarkar et al., 2024) et d'AfroBench (Ojo et al., 2025).

## 3. Méthode

## 3.1. Ensemble de données

Nous utilisons notre ensemble de données de test de cloze existant tel que collecté dans Lotz et al. (à paraître). Cette étude a inclus 595 participants parlant l'afrikaans, tous âgés de plus de 18 ans. Un ensemble de 40 articles d'environ 300 mots chacun issus de 7 genres a été utilisé (6 articles d'un magazine hebdomadaire populaire, 6 textes produits par le gouvernement sud-africain, 6 articles de journaux, 6 brochures d'assurance, 6 brochures de santé, 5 bulletins d'information électroniques et 5 textes de consentement libre et éclairé). Les textes ont été choisis pour représenter différents niveaux de lisibilité, par exemple, les articles du magazine hebdomadaire populaire seraient censés être dans un registre plus bas et donc plus faciles à lire que les textes gouvernementaux sélectionnés. Cinq tests de cloze ont été créés pour chacun des 40 textes, ce qui a donné 200 tests de cloze imprimés, avec environ 50 éléments de cloze dans chaque test. Il y avait environ 6 participants par test de cloze, variant entre 2 et 10. Chaque participant a complété environ 100 éléments de cloze, conduisant à un ensemble de données de 59 111 annotations. L'approche de notation exacte (O'Toole et King, 2011) a été suivie pour assurer une notation uniforme.

## 3.2. Modèles de langage

Nous avons mené les expériences de complétion de closure en utilisant des LM masqués basés sur des transformeurs encodeur uniquement, car leur objectif de pré-entraînement correspond directement à la tâche de closure consistant à prédire des tokens masqués. Nous avons utilisé trois types de LM: des modèles entraînés spécifiquement pour l'afrikaans, des modèles multilingues avec l'afrikaans dans leurs données d'entraînement, ainsi que des modèles monolingues entraînés sur une seule langue liée à l'afrikaans de différentes manières: le néerlandais en tant que langue de la Basse-Franconie et l'anglais en tant que parent anglo-frison germanique occidental plus éloigné.

Modèles en afrikaans Le modèle principal que nous utilisons dans cette étude est afRoBERTa (Eiselen, 2023), un modèle basé sur RoBERTa-base (Liu et al., 2019), mais entraîné uniquement sur des textes en afrikaans – environ 350 millions de mots. afRoBERTa a été développé par le Centre for Text Technology (CTexT) de la North-West University en Afrique du Sud. De plus, nous utilisons Afro-XLM-R (Alabi et al., 2022), qui est une adaptation de XLM-R-large (Conneau et al., 2020) avec un ajustement fin adaptatif multilingue pour 17 langues africaines, dont l'afrikaans (entraîné sur le corpus mC4 : 752,2 Mo ; 3 697 430 phrases). AfroXLM-R est en fait un modèle multilingue, mais se distingue des autres modèles multilingues en ce qu'il a encore un focus spécifique sur l'afrikaans.

Modèles multilingues Nous employons trois LM multilingues différents. Les deux premiers sont XLM-R base et large (Conneau et al., 2020), qui sont des modèles basés sur RoBERTa entraînés sur 100 langues à travers 2,5 To de données CommonCrawl. Enfin, nous utilisons le plus petit mmBERT (Marone et al., 2025), qui a été entraîné sur 3 To de données couvrant 1 800 langues, avec une attention particulière portée aux langues peu dotées.

Modèles monolingues non-afrikaans Par souci d'exhaustivité, nous avons également exécuté deux modèles qui n'ont pas du tout été entraînés sur l'afrikaans lui-même, mais uniquement sur des langues apparentées, à savoir le modèle néerlandais BERTje (De Vries et al., 2019) et le modèle anglais DeBERTaV3 (He et al., 2021). Cependant, nous avons constaté que ces modèles étaient, en essence, incapables d'effectuer la tâche, car leurs vocabulaires ne contiennent pas assez de mots en afrikaans. Par souci de brièveté, nous n'incluons pas les résultats sur ces modèles dans la section suivante.

## 3.3. Paramètres LM

Contexte Pour compléter les tests de cloze, les LM de cette étude doivent prédire plusieurs masques par phrase. Cependant, si tous ces éléments devaient être prédits simultanément, le modèle serait désavantagé par rapport aux humains, car les humains peuvent garder une trace de leurs prédictions précédentes et les utiliser comme contexte, ce qui aide aux prédictions ultérieures. Par conséquent, pour assurer un processus aussi proche que possible de celui que suivraient les humains, nous faisons passer le modèle par le test de cloze de gauche à droite, et insérons sa prédiction finale comme contexte supplémentaire pour les prédictions ultérieures.

Tokenisation Étant donné que les LM de type transformeur utilisent la tokenisation en sous-mots, il peut arriver qu'un mot masqué soit composé de plus d'un sous-mot. Nous avons choisi de faire en sorte que le modèle prédise soit (1) uniquement le premier sous-mot par masque (paramétrage 'first') soit (2) génère chaque sous-mot étape par étape jusqu'à ce que le mot complet soit reconstruit (reconstruction itérative) et de comparer ces résultats. Certains chercheurs optent pour la simplicité de l'Option 1 (Kalo et Fichtel, 2022 ; Jacobs et al., 2024), cependant, si un seul token par masque est autorisé, on ne peut pas évaluer pleinement les réponses de mots en plusieurs parties. La stratégie de reconstruction itérative (Kalinsky et al., 2023) dans l'Option 2 est liée à la prédiction de SpanBERT (Joshi et al., 2020a), et garantit que les modèles sont évalués équitablement lors de la reconstruction de mots multi-token. Dans nos expériences, il y avait peu de différence entre les deux paramètres, et par conséquent nous choisissons de montrer uniquement les résultats pour le paramétrage plus réaliste de la reconstruction itérative.

Normalisation Des tolérances pour la capitalisation, les signes diacritiques de l'afrikaans et l'utilisation des traits d'union en afrikaans sont appliquées par le biais de la normalisation. L'évaluation de l'utilisation de l'article indéfini 'n, une contraction de sa forme historique néerlandaise een, est également assouplie, permettant à plusieurs variations ('n, ' n, et n, pour n'en citer que quelques-unes, même si elles ne sont pas strictement correctes en raison d'une apostrophe erronée utilisée ou omise) d'être considérées comme correctes (équivalent anglais : a).

p04-01.png

Figure 1 : Exactitude vs. probabilité du LM pour les modèles utilisés dans cet article. Les prédictions sont regroupées par intervalles de confiance de 0,05 et nécessitent au moins 100 instances pour être incluses.

p05-01.png

Tableau 1 : Un exemple d'application de notre schéma d'annotation.

## 3.4. Évaluation

Nous nous intéressons à la corrélation entre les résultats LM et les réponses humaines. Nous corrélons la sortie de chaque LM avec le score moyen des humains sur un élément de cloze donné. Par exemple, si 4 humains sur 6 ont donné une réponse correcte, cela donnerait un score d'exactitude de 0,67. Nous calculons les r et r2 de Pearson, ainsi que le ρ de Spearman sur les 10 996 éléments de cloze uniques. Il est clair comment évaluer la production humaine, mais il existe de multiples façons de calculer la performance d'un LM. Les trois méthodes que nous avons employées sont décrites ci-dessous.

Probabilités La métrique la plus évidente serait l'utilisation des probabilités softmax de la réponse correcte. Cela est indépendant du rang de la réponse : si un modèle a attribué une probabilité de 21 % à la bonne réponse, nous corrélons simplement 0,21 avec la note humaine, que le modèle ait eu cela comme sa meilleure prédiction ou non. À titre de vérification, nous avons tracé la confiance (= probabilité) de la prédiction finale de chaque modèle par rapport à son exactitude, et nous avons trouvé une corrélation claire entre les deux à la figure 1.

Rang réciproque On pourrait soutenir que le classement des réponses est un meilleur signal que les probabilités seules. Pour cette métrique, nous attribuons un score basé sur le rang réciproque de la bonne réponse, défini comme RR = 1/i, où i est l'indice de la bonne réponse. Cela donne plus de poids aux petites différences en haut du classement, tandis que les différences en bas du classement sont négligeables (Olney, 2022).

Top-K Une méthode différente d'inclure des informations de classement est de regarder les prédictions Top-K, et simplement attribuer un score de 1 si la prédiction correcte se produit dans le Top-K. Par exemple, si un modèle prédit le mot correct à la 10e position, il obtiendrait un score de 1 pour K=10 et plus, mais un score de 0 pour K=9 et moins.

## 3.5. Annotation manuelle

Pour mieux comprendre comment les humains et les LM diffèrent lorsqu'ils fournissent des réponses pour l'ensemble cloze-test, nous effectuons une annotation manuelle sur un sous-ensemble des données. Les réponses de Cloze pour sept textes, un de chacun de nos sept genres de texte, ont été annotées par quatre annotateurs. Les annotateurs parlent l'afrikaans comme langue maternelle, tous ont des diplômes de premier cycle en sciences du langage, et trois ont des qualifications postuniversitaires. Deux sont des praticiens expérimentés de la langue avec plus de 25 ans d'expérience chacun, un est un étudiant en maîtrise de linguistique, et un est un bibliothécaire retraité. Les annoteurs ont reçu des instructions claires pour la tâche, y compris des exemples d'annotation détaillés. Aucune distinction n'a été faite entre les sous-ensembles de réponses de cloze humain et LM lorsqu'ils ont été présentés aux annotateurs; les réponses ont été brouillées avant l'annotation et désembrouillées par la suite.

Suivant la procédure de notation Acceptable cloze de Carrell et coll. (1993) pour leur étude sur les stratégies de lecture en langue première et en langue seconde, nous avons élaboré un schéma d'annotation composé de cinq catégories :

1. Correspondance, avec différence d'orthographe ou autre

2. Synonyme

3. Ajustement plausible dans le contexte

4. Ajustement alternatif (signification différente)

5. Incorrect

Ces catégories ont été utilisées pour annoter les réponses déjà considérées comme fausses selon la méthode de notation Exact cloze. Si la réponse humaine ou celle du LM correspondait exactement à la chaîne de caractères de la réponse de référence, aucune annotation n'était nécessaire. Pour chaque élément de cloze applicable, les annotateurs ont jugé la sortie de afRoBERTa, ainsi que la réponse humaine la plus fréquente. Nous avons agrégé les annotations des quatre annotateurs en sélectionnant l'annotation la plus fréquente pour chaque élément de type cloze, et dans les cas où il y avait égalité, en reflétant le verdict de l'Annotateur 4, l'annotateur le plus expérimenté, et également un auteur de l'étude actuelle. Les annotations peuvent être considérées comme des points sur un continuum avec une acceptabilité raisonnable à une extrémité et une incorrectitude totale à l'autre extrémité. Un exemple de l'application du schéma d'annotation peut être vu dans le Tableau 1.

p06-01.png

Figure 2 : Performance à top-K pour les LM sous enquête.

Accord Nous avons évalué l'accord inter-évaluateurs au moyen de l'alpha de Krippendorff (α) et du kappa de Cohen pondéré linéaire moyen par paires (κw de Cohen) en raison de la nature ordinale du schéma d'annotation. Pour les quatre annotateurs, nous obtenons un α de Krippendorff de 0,63. Les valeurs κw de Cohen par paire pour les 6 paires d'annotateurs variaient de 0,44 à 0,64, ce qui indique un accord modéré entre les annotateurs.

## 4. Résultats et discussion

Le tableau 2 présente les principaux résultats de notre étude. Tous les modèles présentent une corrélation claire, bien que modeste, avec les réponses humaines. Nous obtenons la meilleure corrélation en regardant directement les probabilités LM, au lieu de la méthode de rang réciproque plus sophistiquée. Il est remarquable que le modèle présentant la meilleure corrélation soit en fait afRoBERTa (r=0,62 ; r2=0,38 ; ρ de Spearman=0,62), qui a été entraîné uniquement sur l'afrikaans. Cette observation montre qu'il existe encore un besoin clair de développer de tels modèles plus petits, uniquement encodeurs, pour une seule langue, même si les grands LM peuvent prendre en charge de nombreuses tâches pour une langue donnée.

Plus grand n'est pas meilleur Les figures 2a et 2b montrent l'exactitude et la corrélation (ρ) lorsque l'on utilise les valeurs Top-K de 1 à 25, où une valeur K de 1 est généralement utilisée pour calculer l'exactitude du LM sur la tâche. Ces chiffres aident à mettre en lumière une observation cruciale: les modèles qui fonctionnent mieux sur la tâche globale (AfroXLM-R et XLM-R-large) ne sont en fait pas mieux corrélés avec les réponses humaines. Entraîner simplement de meilleurs LM n'est manifestement pas la voie à suivre pour proposer de meilleurs modèles d'estimation de la lisibilité. Cette observation corrobore les résultats d'Oh et Linzen (2025), qui suggèrent que des recherches supplémentaires doivent être menées sur l'entraînement de LMs plus plausibles cognitivement.

p06-02.png

Tableau 2 : Résultats de l'application de plusieurs LMs sur notre jeu de données de tests de cloze en afrikaans. Le r de Pearson, le r2 et le ρ de Spearman sont des mesures de corrélation avec les réponses humaines. « Acc » indique l'exactitude générale des LMs (K=1). « Sc » indique le score RR moyen d'un modèle. L'exactitude humaine était de 0,51.

Résultats par genre Dans le tableau 3, nous présentons l'exactitude (K=1) et les corrélations du modèle le mieux corrélé, afRoBERTa, par genre de texte. Il s'avère que les métriques ne diffèrent pas beaucoup les unes des autres par type de texte. D'une part, c'est une bonne nouvelle : utiliser les LM de cette manière est une méthode robuste qui n'est pas facilement perturbée par des textes d'un style différent. D'autre part, on pourrait supposer que ces textes auraient des niveaux de lisibilité différents – un aspect que les LMs ne capturent pas encore automatiquement. Déterminer comment mettre cela en œuvre efficacement reste un défi clé pour les recherches futures.

p07-01.png

Tableau 3 : Scores par genre de texte pour afRoBERTa, en utilisant la méthode des probabilités pour calculer les corrélations. « Inst » désigne le nombre d'items de closure qui ont été remplis, et K=1 pour l'exactitude du LM.

p07-02.png

Figure 3 : Comparaison des probabilités du LM (afRoBERTa) et des probabilités humaines agrégées pour les instances représentées. La ligne noire marque les points où le collectif humain agrégé et le LM attribuent la même probabilité à leurs prédictions top-1 respectives.

Probabilités humaines et du LM Pour explorer la façon dont les probabilités humaines et du LM sont liées, nous suivons Goldstein et al. (2022) et agrégeons les attentes humaines et du LM (afRoBERTa) pour chaque élément de cloze à la figure 3. L'axe des x montre la probabilité assignée par les humains pour la réponse humaine la plus fréquente : pour chaque élément de cloze, nous agrégeons les réponses humaines disponibles (variant de 2 à 10) et définissons la probabilité comme la proportion de participants ayant produit la réponse la plus fréquente. L'axe des y montre la probabilité assignée par le LM de sa prédiction top-1 (K=1). Il convient de noter que les probabilités tracées reflètent la confiance, et non l'exactitude. L'exactitude est évaluée séparément en comparant la réponse humaine la plus fréquente et la prédiction top-1 du LM à la réponse cloze de référence. Parmi les 10 797 cas tracés, le LM et les humains sont corrects dans 4 643 cas (43 %, vert); les deux sont incorrects dans 2 714 cas (25 %, rouge), les réponses humaines seulement sont correctes dans 2 974 cas (28 %, bleu) et le LM seul est correct dans 466 cas (4 %, violet). Cela montre que, bien que les humains individuels aient une exactitude très similaire à celle des LM (voir le tableau 3), les groupes agrégés d'humains sont clairement plus exacts.

p07-03.png

Tableau 4 : Analyse de l'exactitude du LM (%) sur les mots de référence multi-segments pour différentes valeurs de l'évaluation Top-K, évaluée dans deux configurations.

Exactitude des mots en plusieurs segments Le nombre de mots de référence qui sont divisés en plusieurs segments dépend du tokeniseur, qui peut différer d'un modèle à l'autre. Il s'agit d'un défi supplémentaire pour les modèles de générer correctement de tels mots multi-tokens. Nous rapportons l'exactitude des LM sur de tels mots dans le tableau 4. Plusieurs enseignements importants émergent des données : tout d'abord, afRoBERTa doit prédire considérablement moins de mots multi-parties, puisqu'il s'agit du seul modèle avec un tokeniseur spécifiquement adapté à l'afrikaans. Deuxièmement, bien que le tokeniseur spécifique à l'afrikaans n'ait pas amélioré la performance globale du modèle, la figure 2a suggère qu'il pourrait avoir contribué à la corrélation plus forte entre la production du modèle et les réponses humaines. Troisièmement, l'exactitude pour les mots à plusieurs parties est encore assez faible, même lorsque le paramètre indulgent « first » est appliqué, où les modèles doivent prédire uniquement la première partie. Nous interprétons cela comme montrant que la technicité de la prédiction de tokens en plusieurs morceaux n'influence pas négativement l'analyse. En fait, on s'attend à ce qu'il soit difficile pour un LM de prédire correctement des tokens en plusieurs morceaux, indépendamment de l'implémentation technique. Ces mots sont par définition relativement obscurs, puisqu'ils n'ont pas été fusionnés en un seul token pendant l'entraînement, et sont donc plus difficiles à prédire de toute façon.

p08-01.png

Tableau 5 : Pourcentage d'annotations par catégorie, réparties selon les réponses humaines ou du LM. Les deux colonnes les plus à droite montrent les pourcentages sur un sous-ensemble (98 instances) où à la fois l'humain et le LM ont initialement répondu incorrectement à l'élément de cloze.

## 4.1. Évaluation humaine

Notre analyse révèle une forte corrélation lorsque à la fois un LM et tous les humains ont tort. Mais les humains et les LM peuvent aussi se tromper de différentes manières. Sur les 2 714 cas où afRoBERTa ainsi que les humains agrégés ont répondu incorrectement, ils ont répondu avec le même mot exact dans 614 cas (23 %). Pour mieux comprendre les différences entre les erreurs humaines et celles commises par afRoBERTa, nous avions un sous-ensemble de réponses humaines et de réponses LM cloze annotées sur la base du schéma d'annotation décrit dans la section 3.5.

Puisque nous n'annotons que les cas où il n'y a pas de correspondance de chaîne exacte, il y avait 122 réponses de cloze humain et 206 réponses de cloze LM à annoter. Le tableau 5 présente les résultats de l'annotation combinée. Il y a une tendance claire ici : les humains agrégés ont été beaucoup plus souvent corrects que le LM (AfRoBERTa), et aussi beaucoup moins souvent complètement incorrects. Lorsque les humains et le LM avaient tous deux tort selon la méthode de notation Exacte initiale (les deux colonnes les plus à droite du tableau 5), nous observons que les humains sont plus souvent au moins proches de la bonne réponse, en particulier en répondant plus fréquemment avec une option qui serait un ajustement plausible. Cette analyse montre que, dans les cas où la performance des humains et des LM au test de cloze est fortement corrélée parce que les deux ont eu tort, les réponses des LM ont tendance à être plus éloignées de la bonne réponse que les réponses humaines pour les mêmes éléments de cloze.

## 4.2 Analyse à grains fins

Pour nous assurer que la corrélation que nous avons trouvée n'est pas uniquement due à quelques classes de mots fortement corrélées, nous utilisons Stanza (Qi et al., 2020) pour étiqueter les catégories de mots de l'ensemble de données de référence et les corrélons avec les réponses cloze humaines et LM. Le tableau 6 présente les résultats par étiquette UPOS pour le modèle afRoBERTa. Il est clair que les humains et le LM trouvent les mêmes mots faciles ou difficiles : la plus grande différence d'exactitude entre le LM et les humains par étiquette UPOS n'est que de 10 %. La corrélation globale entre l'exactitude des réponses humaines et celle du LM n'est pas causée par un petit nombre de catégories de mots très fortement corrélées – il y a au moins une corrélation modeste pour tous les groupes de catégories grammaticales.

p08-02.png

Tableau 6 : Analyse UPOS avec LM (afRoBERTa) et exactitudes humaines.

Les résultats par catégorie grammaticale correspondent également à l'intuition selon laquelle un LM serait meilleur pour trouver les mots fonctionnels, tandis que les humains seraient meilleurs pour fournir les mots de contenu corrects comme réponses de closure (Bachman, 1985; Xie et al., 2018; Goldstein et al., 2022). Les mots fonctionnels, tels que les déterminants, les prépositions, les pronoms, les conjonctions et les particules, suivent des schémas distincts et sont contraints par la grammaire, ce qui rend plus probable qu'un LM les devine correctement. En revanche, les mots de contenu, tels que les noms, les verbes principaux, les adjectifs et les adverbes, sont moins contraints et portent plus de sens – quelque chose que les humains percevraient mieux.

Le LM a en effet réalisé le pire sur les adjectifs (20%), les noms (21%) et les verbes (31%). Bien que les humains fassent clairement mieux, ils étaient encore au plus 10% meilleurs que le LM. Le LM a surpassé les humains sur les mots fonctionnels en moyenne de 5% (classes UPOS adpositions, auxiliaires et particules), à une exception près : les déterminants (DET). Pour les classes XPOS spécifiques à la langue (voir le tableau 8 de l'annexe D), l'exactitude du LM est en fait 17 % plus élevée pour la catégorie des articles définis (LB). Toutefois, le LM n’a pu obtenir aucun des 262 exemples d’articles indéfinis (LO) corrects, même après l’assouplissement de l’évaluation de ces articles. Cette catégorie est entièrement composée de l'article indéfini 'n en afrikaans, une contraction de sa forme néerlandaise historique een. Il s'avère que le modèle afRoBERTa, curieusement, n'a pas ce mot comme token unique dans son vocabulaire. Parce que prédire correctement plusieurs tokens est quelque chose avec lequel tous les LM ont du mal dans notre configuration, ce problème technique est probablement la raison des mauvaises performances sur cette balise XPOS.

## 5. Conclusion

Dans cet article, nous posons les bases du développement d'un système d'évaluation de la lisibilité de haute qualité pour l'afrikaans. Nous sommes les premiers à utiliser un ensemble de données de tests de cloze remplis par des humains pour étudier la corrélation avec les LMs sur ces données pour une langue autre que l'anglais. Nous constatons que les LM de cette étude sont en effet bien corrélés avec les réponses humaines, montrant leur potentiel pour évaluer automatiquement la lisibilité. La corrélation n'est pas non plus entraînée par seulement quelques classes de mots corrélées fortement; plutôt elle est répartie relativement uniformément sur toutes les classes de mots. Nous montrons en outre que, dans les cas où la performance du test de cloze des humains et d'un LM corrèle fortement parce que les deux avaient tort, les réponses du LM tendent à être plus éloignées que les réponses humaines pour les mêmes éléments de cloze. Il est à noter que le modèle présentant la meilleure corrélation n'est ni le plus grand ni le plus précis, mais un modèle monolingue plus petit – une observation qui souligne le besoin de LM monolingues plus petits.

Dans nos travaux futurs, nous visons à constituer un vaste corpus de textes en afrikaans couvrant divers niveaux de lisibilité, afin d'entraîner et d'évaluer des systèmes de haute qualité capables de déterminer automatiquement la lisibilité de tout texte donné en afrikaans.

## 6. Limites

Cette recherche n'est qu'un point de départ pour développer un système d'évaluation de lisibilité de haute qualité pour l'afrikaans. L'étude est menée sur un ensemble de données en afrikaans, un choix qui est approprié pour notre objectif actuel, mais qui limite néanmoins l'étude, dans la mesure où d'autres langues sont exclues. L'ensemble de données n'est pas non plus représentatif de tous les textes disponibles en afrikaans. Nous avons également choisi d'expérimenter avec des modèles de langage de type encodeur uniquement, ce qui est suffisant pour notre objectif actuel, mais il existe en effet de nombreux autres modèles qui pourraient être expérimentés. L'annotation du sous-ensemble des réponses de cloze aurait également pu être plus étendue, mais a servi son but pour notre exploration.

## 7. Remerciements

Nous tenons à remercier Carel Jansen d'avoir initié la collecte de l'ensemble de données sur les tests de cloze chez l'homme, et nous lui sommes reconnaissants de sa contribution à cet article. Nous tenons également à remercier nos évaluateurs anonymes pour leurs précieux commentaires sur les versions précédentes du document. Nous sommes également très reconnaissants à nos annotateurs. Le financement de l'Université de Stellenbosch, de l'Université de Groningen et de la Fondation Van Ewijck a rendu cette étude possible.

## Notes

1 Une feuille Excel a malheureusement été corrompue, nous travaillons donc avec 199 fichiers.

2 Tout le code est disponible sur: https://github.com/lotzdata/LM_human_cloze_performance

3 Étant donné la taille importante de l'échantillon, toutes nos corrélations sont significatives, avec de très petits intervalles de confiance, que nous omettons par souci de concision.

4 Cela est souvent qualifié de surprisal également.

5 Des instructions d'annotation détaillées sont présentées au tableau 7 de l'annexe C.

6 Voir la figure 5 de l'annexe B pour une matrice de confusion entre deux annotateurs.

7 Étant donné que les probabilités humaines agrégées sont fondées sur un nombre restreint et variable de réponses, les valeurs de l’axe des abscisses sont discrètes, ce qui produit des bandes visibles contenant de nombreux points les uns sur les autres. Nous ajoutons une variation aléatoire (jitter) allant jusqu'à 0,03 aux points de données pour améliorer la visibilité. Le graphique original est disponible sous forme de Figure 4 dans l'Appendice A.

8 L'exactitude de l'étiquetage est rapportée à 98,6 % pour UPOS et à 95,8 % pour XPOS (Stanford NLP Group, 2024).

9 Les formes complètes des abréviations sont disponibles ici : https://universaldependencies.org/u/pos/

10 Le développeur a confirmé que 'n était dans les données d'entraînement, mais n'a pas pu clarifier pourquoi ce n'était pas un token unique.

## 8. Références bibliographiques

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 1498–1537, Toronto, Canada. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Liesbeth Augustinus, Peter Dirix, Daniel van Niekerk, Ineke Schuurman, Vincent Vandeghinste, Frank Van Eynde, and Gerhard van Huyssteen. 2016. AfriBooms: An online treebank for Afrikaans. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 677–682, Portorož, Slovenia. European Language Resources Association (ELRA).

Lyle F Bachman. 1985. Performance on cloze tests with fixed-ratio and rational deletions. TESOL Quarterly, 19(3):535–556.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The Belebele Benchmark: A parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Marc Benzahra and François Yvon. 2019. Measuring text readability with machine comprehension: a pilot study. In Proceedings of the Fourteenth Workshop on Innovative Use of NLP for Building Educational Applications, pages 412–422, Florence, Italy. Association for Computational Linguistics.

John R. Bormuth. 1967. The cloze readability procedure: A review of research on its use for evaluating instructional materials. Research Report ED010983, University of California, Los Angeles, CRESST / Centre for the Study of Evaluation.

John R. Bormuth. 1968. Cloze as a measure of readability: Criterion-reference scores. Yearbook of the International Reading Association, 17:303–317.

Patricia L Carrell, Joan J. Carson, and Dong Zhe. 1993. First and second language reading strategies: Evidence from cloze. Reading in a Foreign Language, 10(1):953–65.

Kevyn Collins-Thompson. 2014. Computational assessment of text readability. ITL-International Journal of Applied Linguistics, 165(2):97–135.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jac Conradie and Anna Coetzee. 2014. 47. Afrikaans, pages 897–918. De Gruyter Mouton, Berlin, Boston.

Scott A Crossley, Stephen Skalicky, and Mihai Dascalu. 2019. Moving beyond classic readability formulas: New methods and new models. Journal of Research in Reading, 42(3-4):541–561.

Achmat Davids. 1994. Afrikaans—die produk van akkulturasie. In G. Olivier and A. Coetzee, editors, Nuwe perspektiewe op die geskiedenis van Afrikaans, pages 110–119. Southern Boekuitgewers, Pretoria.

Wietse De Vries, Andreas van Cranenburgh, Arianna Bisazza, Tommaso Caselli, Gertjan van Noord, and Malvina Nissim. 2019. BERTje: A Dutch BERT model. arXiv preprint arXiv:1912.09582.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Peter Dirix. 2023. The need for a large(r) Afrikaans treebank. Stellenbosch Papers in Linguistics Plus, 67.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of the Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

William H. DuBay. 2004. The principles of readability. Report, Impact Information, Costa Mesa, CA. Available at ERIC. Accessed 20 September 2022.

Roald Eiselen. 2023. NCHLT Afrikaans RoBERTa language model. SADiLaR Language Resource Repository, License: Creative Commons Attribution 4.0 International (CC-BY 4.0). Accessed 5 Oct 2023.

Roald Eiselen and Tanja Gaustad. 2023. Deep learning and low-resource languages: How much data is enough? A case study of three linguistically distinct South African languages. In Proceedings of the Fourth Workshop on Resources for African Indigenous Languages (RAIL 2023), pages 42–53. Association for Computational Linguistics.

Thomas François. 2015. When readability meets computational linguistics: A new paradigm in readability. Revue française de linguistique appliquée, (2):79–97.

Anna S. Gellert and Carsten Elbro. 2013. Activation of background knowledge for inference making: Effects on reading comprehension. Scientific Studies of Reading, 17(5):435–452.

A. Goldstein, Z. Zada, E. Buchnik, M. Schain, A. Price, B. Aubrey, S. A. Nastase, A. Feder, D. Emanuel, A. Cohen, A. Jansen, H. Gazula, G. Choe, A. Rao, C. Kim, C. Casto, L. Fanda, W. Doyle, D. Friedman, P. Dugan, L. Melloni, R. Reichart, S. Devore, A. Flinker, L. Hasenfratz, O. Levy, A. Hassidim, M. P. Brenner, Y. Matias, K. A. Norman, O. Devinsky, and U. Hasson. 2022. Shared computational principles for language processing in humans and deep language models. Nature Neuroscience, 25:369–380.

K. S. Goodman. 1967. Reading: A psycholinguistic guessing game. Journal of the Reading Specialist, 6:126–135.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021. DeBERTaV3: Improving DeBERTa using ELECTRA-style pre-training with gradient-disentangled embedding sharing. CoRR, abs/2111.09543.

Karl Moritz Hermann, Tomáš Kočiský, Edward Grefenstette, Lasse Espeholt, Will Kay, Mustafa Suleyman, and Phil Blunsom. 2015. Teaching machines to read and comprehend. In Advances in Neural Information Processing Systems 28, pages 1693–1701.

Markus J Hofmann, Steffen Remus, Chris Biemann, Ralph Radach, and Lars Kuchinke. 2022. Language models explain word reading times better than empirical predictability. Frontiers in Artificial Intelligence, 4:730570.

Raymond Joseph Horton. 1974. The construct validity of cloze procedure: An exploratory factor analysis of cloze, paragraph reading, and structure-of-intellect tests. Reading Research Quarterly, 10(2):248–251.

Cassandra L Jacobs, Loïc Grobol, and Alvin Tsang. 2024. Large-scale cloze evaluation reveals that token prediction tasks are neither lexically nor semantically aligned. arXiv preprint arXiv:2410.12057.

Carel Jansen, Rose Richards, and Liezl Van Zyl. 2017. Evaluating four readability formulas for Afrikaans. Stellenbosch Papers in Linguistics Plus, 53:149–166.

Mandar Joshi, Danqi Chen, Yinhan Liu, Daniel S. Weld, Luke Zettlemoyer, and Omer Levy. 2020a. SpanBERT: Improving pre-training by representing and predicting spans. Transactions of the Association for Computational Linguistics, 8:64–77.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020b. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Tom Kalinsky, Assaf Kasirer, and Yoav Goldberg. 2023. Simple and effective multi-token completion from masked language models. In Findings of the Association for Computational Linguistics: EACL 2023, pages 2345–2359. Association for Computational Linguistics.

Jan-Christoph Kalo and Leandra Fichtel. 2022. Kamel: Knowledge analysis with multitoken entities in language models. In Automated Knowledge Base Construction (AKBC).

Judith M. H. Kamalski. 2007. Coherence Marking, Comprehension and Persuasion: On the Processing and Representation of Discourse. Ph.D. thesis, Utrecht University.

Suzanne Kleijn. 2018. Clozing in on readability: How linguistic features affect and predict text comprehension and on-line processing. Ph.D. thesis, Utrecht University.

Miyoko Kobayashi. 2002. Cloze tests revisited: Exploring item characteristics with special attention to scoring methods. The Modern Language Journal, 86(4):571–586.

Ernst Kotzé. 2018. Die klassifikasie van Afrikaans. LitNet (Menings). Published 18 April 2018. Accessed: 2026-02-16.

Anna Laurinavichyute, Irina A Sekerina, Kristina Bagdasaryan, Svetlana Alexeeva, and Nikita Zmanovksy. 2017. Russian sentence corpus: Benchmark measures of eye movements in reading in cyrillic. International Journal of Corpus Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. RoBERTa: A robustly optimized BERT pretraining approach. arXiv preprint arXiv:1907.11692.

Adrielli Tina Lopes Rego, Joshua Snell, and Martijn Meeter. 2024. Language models outperform cloze predictability in a cognitive model of reading. PLOS Computational Biology, 20(9):e1012117.

Susan Lotz, Bo Blankers, Rik van Noord, and Carel Jansen. forthcoming. Readability assessment in Afrikaans: Cloze scores, linguistic features and cross-validated linear regression. Southern African Linguistics and Applied Language Studies, forthcoming (preprint).

Marc Marone, Orion Weller, William Fleshman, Eugene Yang, Dawn Lawrie, and Benjamin Van Durme. 2025. mmBERT: A modern multilingual encoder with annealed language learning. arXiv preprint arXiv:2509.06888.

Cindy McKellar. 2022. Autshumato English–Afrikaans parallel corpora. SADiLaR Language Resource Repository.

Tebatso Gorgina Moape, Fulufhelo Mthombeni, and Annemie Stoman. 2025. Evaluating the impact of data scarcity on model performance in a low-resource Afrikaans question answering model. In 2025 Conference on Information Communications Technology and Society (ICTAS), pages 1–6.

Anastasia Nikiforova, Sergey Pletenev, Daria Sinitsyna, Semen Sorokin, Anastasia Lopukhina, and Nick Howell. 2020. Language models for cloze task answer generation in Russian. In Proceedings of the Second Workshop on Linguistic and Neurocognitive Resources, pages 28–37, Marseille, France. European Language Resources Association.

Byung-Doh Oh and Tal Linzen. 2025. To model human linguistic prediction, make LLMs less superhuman. arXiv preprint arXiv:2510.05141.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Andrew M Olney. 2022. Assessing readability by filling cloze items with transformers. In International Conference on Artificial Intelligence in Education, pages 307–318. Springer.

JM O'Toole and RAR King. 2011. The deceptive mean: Conceptual scoring of cloze entries differentially advantages more able readers. Language Testing, 28(1):127–144.

PanSALB. 2021. The status of Afrikaans as an indigenous South African language. Accessed: 2026-02-16.

Denis Paperno, Germán Kruszewski, Angeliki Lazaridou, Ngoc Quan Pham, Raffaella Bernardi, Sandro Pezzelle, Marco Baroni, Gemma Boleda, and Raquel Fernández. 2016. The LAMBADA dataset: Word prediction requiring a broad discourse context. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1525–1534, Berlin, Germany. Association for Computational Linguistics.

Fabio Petroni, Tim Rocktäschel, Sebastian Riedel, Patrick Lewis, Anton Bakhtin, Yuxiang Wu, and Alexander Miller. 2019. Language models as knowledge bases? In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 2463–2473, Hong Kong, China. Association for Computational Linguistics.

Daniele Puccinelli, Silvia Demartini, and Pier Luigi Ferrari. 2021. Tackling Italian University assessment tests with transformer-based language models. In Proceedings of the Eighth Italian Conference on Computational Linguistics (CLiC-it 2021), pages 404–409, Milan, Italy. CEUR Workshop Proceedings.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A Python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 101–108, Online. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. 2019. Language models are unsupervised multitask learners. OpenAI Technical Report.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of machine learning research, 21(1).

SADiLaR Language Resource Repository. Search results for Afrikaans. Accessed: 2026-02-17.

Emily Sadlier-Brown, Millie Lou, Miikka Silfverberg, and Carla Kam. 2024. How useful is context, actually? Comparing LLMs and humans on discourse marker prediction. In Proceedings of the Workshop on Cognitive Modeling and Computational Linguistics, pages 231–241, Bangkok, Thailand. Association for Computational Linguistics.

C. Shain, C. Meister, T. Pimentel, R. Cotterell, and R. Lévy. 2024. Large-scale evidence for logarithmic effects of word predictability on reading time. Proceedings of the National Academy of Sciences, 121.

Stanford NLP Group. 2024. Model performance - Stanza. Accessed: 19 February 2026.

W. L. Taylor. 1953. "Cloze procedure": A new tool for measuring readability. Journalism Quarterly, 30:415–433.

Sowmya Vajjala. 2022. Trends, limitations and open challenges in automatic readability assessment research. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5366–5377, Marseille, France. European Language Resources Association.

Sowmya Vajjala and Ivana Lučić. 2018. OneStopEnglish corpus: A new corpus for automatic readability assessment and text simplification. In Proceedings of the Thirteenth Workshop on Innovative Use of NLP for Building Educational Applications, pages 297–304, New Orleans, Louisiana. Association for Computational Linguistics.

Virtuele Instituut vir Afrikaans (VivA). Korpusportaal: Oop (explore corpus). Accessed: 2026-02-17.

Rodrigo Wilkens, Patrick Watrin, Rémi Cardon, Alice Pintard, Isabelle Gribomont, and Thomas François. 2024. Exploring hybrid approaches to readability: experiments on the complementarity between linguistic features and transformers. In Findings of the Association for Computational Linguistics: EACL 2024, pages 2316–2331, St. Julian's, Malta. Association for Computational Linguistics.

Qizhe Xie, Guokun Lai, Zihang Dai, and Eduard Hovy. 2018. Large-scale cloze test dataset created by teachers. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2344–2356, Brussels, Belgium. Association for Computational Linguistics.

## A. Nuage de points d'origine

La Figure 4 montre le diagramme de dispersion de la Figure 3 sans aucune gigue pour améliorer la visualisation. Si trop de répondants humains ont sauté un élément, cet élément ne pouvait pas être tracé, ce qui a entraîné moins d'instances tracées que le nombre total d'éléments de type cloze.

p13-01.png

Figure 4 : Diagramme de dispersion original : Comparaison de LM (afRoBERTa) et de probabilités humaines agrégées pour les instances tracées. La ligne noire marque les points où le collectif humain agrégé et LM attribuent la même probabilité à leurs prédictions top-1 respectives.

## B. Matrice de confusion

La figure 5 montre une matrice de confusion pour les annotateurs 1 et 2. Elle montre la tendance générale, également observée chez d'autres annotateurs, selon laquelle les annotateurs s'accordent souvent sur la gravité générale ou l'adéquation, mais pas toujours sur le point de coupure exact entre les catégories voisines.

p13-02.png

Figure 5 : Matrice de confusion pour les annotations des annoteurs 1 et 2 (κ<sub>w</sub> de Cohen par paires = 0,64), montrant une certaine confusion avec les catégories adjacentes.

p14-01.png

Tableau 7 : Instructions supplémentaires pour les annotateurs.

## C. Instructions d'annotation détaillées

Le tableau 7 présente les instructions d'annotation plus détaillées par catégorie qui ont été données aux quatre annoteurs.

## D. Résultats XPOS à granularité fine

Le tableau 8 montre la comparaison entre la performance du LM et celle des humains par tag XPOS.

p14-02.png

Tableau 8 : Analyse XPOS avec les précisions du LM et des humains. Les formes complètes des abréviations sont disponibles ici : https://www.sketchengine.eu/afrikaans-part-of-speech-tagset/
