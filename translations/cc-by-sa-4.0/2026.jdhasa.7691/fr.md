> Machine translation (fr) of "A corpus-based approach to identifying stopwords in multiple languages" by Bronwyn Bowles-King, Tanja Gaustad, Muzi Matfunjwa, Nomsa Skosana, Benito Trollip, Michelle White, Menno Van Zaanen, https://upjournals.up.ac.za/index.php/dhasa/article/view/7691, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Une approche basée sur un corpus pour identifier les mots vides dans plusieurs langues

Bronwyn Bowles-King, Tanja Gaustad, Muzi Matfunjwa, Nomsa Skosana, Benito Trollip, Michelle White, Menno Van Zaanen

**Affiliations**  
Bronwyn Bowles-King1, Tanja Gaustad2, Muzi Matfunjwa1, Nomsa Skosana1,  
Benito Trollip1, Michelle White1, Menno van Zaanen1  
1South African Centre for Digital Language Resources, Potchefstroom, South Africa  
2Centre for Text Technology, North-West University, Potchefstroom, South Africa  
Correspondence: 

## Résumé

Les stopwords sont généralement considérés comme des mots communs, à haute fréquence qui contiennent peu d'informations sémantiques, et ils sont souvent filtrés lors du prétraitement, par exemple, pour économiser la puissance de calcul, améliorer les performances du modèle ou soutenir une analyse ciblée. Cependant, toutes les langues ne disposent pas d'une liste de mots vides facilement disponible. Cette étude identifie des caractéristiques statistiques de mots dans des corpus à usage général pour évaluer les listes de mots vides existantes en afrikaans, en anglais, en isiZulu et en sesotho. Nous examinons si les caractéristiques des mots vides diffèrent pour ces langues par rapport aux caractéristiques généralement utilisées pour identifier les mots vides en anglais, telles que la longueur du mot, la fréquence du mot, la fréquence du document, et les combinaisons de ces caractéristiques. Bien que les stopwords soient omniprésents dans les corpus, ils sont un petit groupe minoritaire en termes de nombre de mots uniques. Cette distribution biaisée soulève des défis dans la modélisation statistique car elle biaise le classificateur vers le groupe plus large de mots de contenu. Nous avons donc appliqué une régression logistique à réseau élastique avec ablation de caractéristiques pour 25 caractéristiques. La différenciation de classe la plus efficace a été obtenue en utilisant un modèle trivarié réduit incluant la longueur du mot, la fréquence de terme logarithmique et la fréquence de document logarithmique, avec des AUC compris entre 98,20 et 99,99 pour les quatre langues. Les évaluations hors du pli pour ce modèle de base ont démontré une faible précision (0,87–6,14) et des scores F1 (1,73–11,53), mais un rappel élevé (91,36–100,00). Nos résultats suggèrent que ces trois mesures statistiques pour l'identification des mots d'arrêt se comportent de manière cohérente dans les langues cibles, quelle que soit l'orthographe ou la taille du corpus, et ils montrent le potentiel de filtrer les mots d'arrêt candidats pour une évaluation et une curation ultérieures.

## 1 Introduction

Une grande quantité de recherches en humanités numériques (DH) utilise le texte comme principal objet d'investigation, qu'il s'agisse d'analyses quantitatives ou qualitatives. Pour appliquer des méthodes numériques, ces textes doivent être disponibles sous forme numérisée et idéalement préparés pour les méthodologies numériques. D'autres disciplines, telles que la linguistique de corpus, la linguistique computationnelle et le traitement du langage naturel (NLP), ont également une longue tradition de travail avec le texte numérique. L'une des techniques employées dans ces domaines de recherche est l'application de listes de mots vides. Dans de nombreuses tâches de linguistique de corpus et de TAL, les mots vides sont retirés des textes pour atténuer l'effet de distorsion des mots à haute fréquence. Comme ce sont des mots à haute fréquence qui portent peu d'informations sémantiques ou uniques, ils ne contribuent pas beaucoup au contenu et sont souvent filtrés lors du prétraitement. Ainsi, les listes de mots vides sont un prérequis pour différentes investigations de corpus ou des tâches de TAL en aval telles que la recherche d'information. Les listes de mots vides, cependant, dépendent de la langue. Créer une telle liste pour une langue qui n'en a pas encore une peut sembler conceptuellement une tâche simple, mais l'identification automatique des mots vides est loin d'être un problème résolu.

Dans le but de construire une méthode réutilisable pour extraire automatiquement une liste de mots vides à partir de textes, nous utiliserons des corpus facilement accessibles pour calculer des caractéristiques spécifiques basées sur les mots pour quelques langues. L'anglais, par le biais du corpus Brown, servira de langue de référence pour identifier les caractéristiques pertinentes des mots vides. En testant et en évaluant différentes combinaisons des caractéristiques choisies, nous espérons comprendre quelles statistiques basées sur les mots identifient le plus précisément les mots vides. Ensuite, les mêmes caractéristiques seront appliquées aux corpus d'afrikaans, d'isiZulu et de sesotho (sous forme de données Wikipedia) pour tester la réutilisabilité des caractéristiques identifiées des mots vides pour ces langues, même si elles ont des corpus de tailles différentes et une orthographe variable. L'objectif ultime est de déterminer si les mesures réussies sont indépendantes des langues ou diffèrent par langue ou famille de langues, et si l'identification automatique des mots vides est possible pour les langues étudiées.

## 2 Contexte

## 2.1 Recherches antérieures sur les mots vides

D’une manière générale, un stopword est un mot qui est omis lorsque l’on travaille avec des concordances de corpus ou des listes de fréquences. En tant que tels, les stopwords sont des mots communs qui sont nécessaires pour former des phrases syntaxiquement correctes, mais ne contribuent pas beaucoup au contenu des phrases. Par exemple, des mots comme "the" et "is" semblent fournir moins d'informations sur le sens d'une phrase par rapport aux mots de contenu comme "computer" ou "bicycle". En général, ils contribuent moins au sens intrinsèque ou à d'autres caractéristiques distinctives d'un texte (Turki et al., 2024). Même si stopword est un terme parfois utilisé en passant comme s'il avait une définition universellement acceptée, ce n'est pas le cas. Le sens du terme stopword peut aller de synonyme d’un mot de classe grammaticale fermée (Gandotra et Arora, 2018; Kucukyilmaz et Akin, 2024) à des mots avec peu ou pas de contenu lexical (Lo et al., 2005; Sarica et Luo, 2021), ou simplement des mots courts et fréquents (Fox, 1989; de Keyser, 2012).

Les définitions de mots vides varient selon les objectifs de recherche et les propriétés du corpus et aucune liste de mots vides n'a une applicabilité universelle. Reconnaissant cette dépendance au contexte, notre approche ne cherche pas une liste globale de mots vides de vérité terrain pour les langues étudiées. Au lieu de cela, nous évaluons dans quelle mesure les caractéristiques statistiques sont utiles pour aider à développer des listes de mots vides constituées de manière indépendante.

À titre d'exemple des différentes façons dont ce terme a été conceptualisé par les chercheurs, Wilbur et Sirotkin (1992, p. 45) définissent un stopword (dans le cadre de la recherche d'information) d'un point de vue pratique, probabiliste et textuel comme ayant "la même probabilité de se produire dans les documents non pertinents pour une requête que dans les documents pertinents pour la requête". Dans le contexte de la langue parlée, Saal et Fourie (2021, p. 1120) se réfèrent aux mots vides dans un sens plus qualitatif comme des mots de remplissage qui aident les locuteurs à formuler leurs pensées et comme « verbleek » [blanchi].

Compte tenu de la fréquence à laquelle les mots vides sont employés, il est raisonnable de conclure qu'ils possèdent certaines caractéristiques ainsi que des implications pratiques. Les chercheurs, tels que Kaur et Buttar (2018) ou Lo et al. (2005), les définissent régulièrement par ce qui leur manque, c’est-à-dire comme des mots qui n’indiquent pas à eux seuls le sujet d’un texte. Cela est vrai pour les mots vides à usage général au moins. En parcourant les listes de diverses langues, telles que les listes "Snowball" de Porter (2001) ou le jeu de données des mots vides ISO (Diaz, 2016), on observe une indication minimale du sujet. Comme ils tendent à avoir un faible poids sémantique et sont fréquents dans la plupart des documents, indépendamment du but ou du genre, les mots vides affectent les processus de recherche d'information et doivent être traités efficacement (Kaur et Buttar, 2018).

Makrehchi et Kamel (2008) observent qu'il existe deux types de mots vides : généraux et spécifiques au domaine. Les mots vides généraux sont spécifiques à la langue et appliqués dans différents contextes ou genres, tandis que les mots vides spécifiques au domaine sont pertinents pour un domaine particulier (voir aussi Ladani et Desai (2020) ; Sarica et Luo (2021)). Les mots vides peuvent être identifiés manuellement ou sélectionnés sur la base d'un examen direct et de l'appréciation du chercheur. Plus précisément, ils peuvent être déterminés et classés linguistiquement, selon des classes grammaticales, lexicales et sémantiques, en fonction des données de recherche (Ladani et Desai, 2020), et cela a été efficacement combiné avec le marquage automatique des parties du discours (Matrane et al., 2025; Van Huyssteen, 2021). En pratique, différentes méthodes sont souvent combinées, et l'étape finale implique une évaluation et une approbation par un locuteur natif ou un expert linguistique, une approche soutenue par des chercheurs travaillant dans divers contextes (Agbeyangi, 2026 ; Dubit et Lamar, 2024 ; Emezue et al., 2023 ; Muhammad et al., 2023).

Ferilli (2021) note que, pour un corpus donné, la fréquence d'un terme (TF), le nombre de fois qu'un mot apparaît dans un document, et la fréquence de document (DF), le nombre de documents dans lesquels un mot apparaît, sont deux méthodes statistiques de base qui peuvent donner des résultats acceptables pour l'identification des mots vides, même pour de petits corpus et les langues sous-dotées. Les méthodes statistiques basées sur la loi de Zipf peuvent également incorporer la fréquence de terme normalisée (NTF), la fréquence inverse de document (IDF) et la fréquence de terme-fréquence inverse de document (TF-IDF) (Ladani et Desai, 2020). Le TF-IDF a été signalé comme une mesure efficace dans toutes les langues parce qu'il identifie les mots omniprésents qui sont probablement de bons candidats pour les mots vides (Achsan et al., 2023; Bashir et al., 2024; Thu and Supnithi, 2023). Cependant, certains chercheurs ont étudié des approches alternatives qui s'appuient sur la fréquence des mots, y compris Van Zaanen et Witzlack-Makarevich (2025), qui ont étudié les mots vides pour le khoekhoe, une langue peu dotée parlée en Afrique australe (voir aussi Dubit et Lamar (2024)).

Il existe plusieurs méthodes de calcul plus sophistiquées pour déterminer les mots vides, ainsi que pour tester leurs caractéristiques et déterminer leur efficacité, y compris l'utilisation des caractéristiques de graphes de réseaux de mots (Ali et al., 2024), des statistiques de probabilité telles que l'entropie (Lo et al., 2005), ou la distribution de Poisson (Baradad et Mugabushaka, 2015). Bien que ces approches intensives en calcul aient connu du succès dans les langues bien dotées en ressources, leur transférabilité aux langues diverses sur le plan typologique et moins dotées en ressources reste un défi ouvert. En particulier, les seuils de fréquence, la distribution des documents et la cohérence orthographique peuvent varier largement entre les langues. Évaluer la performance des caractéristiques statistiques des mots vides à travers les diverses morphologies des langues d'Afrique australe est important dans le développement de nouvelles technologies linguistiques.

## 2.2 Mots vides dans les langues sud-africaines et autres langues à faibles ressources

Les recherches portant sur les mots-vides pour les langues sud-africaines sont rares, pas nécessairement axées sur les langues officielles (Van Zaanen et Witzlack-Makarevich, 2025), et, dans une certaine mesure, dépassées (Taljard et De Schryver, 2002). Dans de nombreux cas, les mots-vides sont mentionnés en passant et retirés d'un corpus avant qu'il ne soit étudié ou analysé (Oriola et Kotzé, 2020; Saal et Fourie, 2021).

Emezue et coll. (2023) décrivent un African Stopwords Project visant à étudier, développer et constituer des listes de mots vides pour les langues africaines. Cette initiative vise à remédier au manque de ressources standardisées de mots vides pour les langues africaines sous-ressourcées et propose une approche systématique impliquant la collecte de données monolingues diverses provenant de plusieurs domaines, l'identification automatique de mots vides candidats à l'aide de techniques statistiques telles que TF-IDF, l'entropie, le gain d'information et la divergence de Kullback–Leibler, suivie d'une évaluation humaine pour valider l'adéquation linguistique des candidats identifiés. Le projet envisage en outre d'intégrer les ressources résultantes dans des boîtes à outils NLP existantes telles que NLTK ou de développer un paquet Python dédié. Ce travail est significatif pour les langues africaines car il démontre une approche ouverte et collaborative du développement de mots vides, combinant des méthodes computationnelles basées sur la fréquence avec une validation linguistique humaine et des contributions communautaires. Depuis sa création, ce projet a constitué des listes de mots vides pour l'afrikaans, le haoussa, l'isiZulu, le kinyarwanda, le kirundi, le kiswahili, l'anglais pidgin nigérian, le sesotho, le somali et le yorùbá, tandis que les ressources proposées pour l'amharique, l'igbo et le shona étaient indisponibles au moment de la rédaction. Le projet adopte une approche open source via son dépôt GitHub African Stopwords, qui fournit des listes de mots vides spécifiques à la langue, des scripts d'extraction, des directives de contribution et une plateforme de discussion où les chercheurs peuvent débattre de candidats de mots vides potentiellement controversés, ainsi qu'élargir, examiner et améliorer les listes de mots vides pour les langues africaines sous-dotées en ressources. Le projet, malheureusement, ne semble pas actuellement actif.

Van Zaanen et Witzlack-Makarevich (2025) ont étudié comment compiler une liste de mots vides pour le khoekhoe en utilisant les motifs de fréquence des mots à travers différents genres de textes. Deux corpus ont été utilisés: un corpus Khoekhoe comprenant six genres (conversation, fiction, savant, divers, presse et religion) et le Corpus Brown (Kučera et Francis, 1967) comme corpus de référence anglais. Pour chaque genre, les chercheurs ont classé les mots par fréquence et sélectionné les N premiers mots. Le chevauchement entre les listes spécifiques au genre a ensuite été mesuré en utilisant le coefficient Jaccard, plutôt que le plus traditionnel TF-IDF. Les résultats ont montré que la variable corpus (anglais contre Khoekhoe) et la paire de genres (les deux genres étant comparés) avaient des effets statistiquement significatifs sur le chevauchement des mots fréquents, le corpus représentant une plus grande proportion de la variance que la paire de genres. Alors que l'anglais affichait un degré relativement élevé de chevauchement dans les mots fréquents à travers les genres, Khoekhoe a montré un chevauchement considérablement plus faible. Van Zaanen et Witzlack-Makarevich (2025) suggèrent que cette différence peut être liée aux caractéristiques typologiques du khoekhoe, rendant l'identification des mots vides par des méthodes basées sur la fréquence plus difficile. Il a été noté que bien que la fréquence des mots puisse contribuer au développement de listes de mots vides, s'appuyer uniquement sur la fréquence est peu susceptible d'être suffisant pour le khoekhoe, et des techniques supplémentaires peuvent être nécessaires pour développer une liste de mots vides efficace pour cette langue peu dotée.

## 2.3 Contexte linguistique

Comme discuté dans la Section 2.1, il existe de nombreuses définitions des mots vides ainsi que des approches pour les identifier. Les langues sud-africaines offrent une dimension supplémentaire d'investigation intéressante. Ils représentent différentes familles de langues avec des caractéristiques linguistiques différentes (germanique, sotho, nguni, et autres), mais ces langues utilisent également différents styles d'écriture orthographique (disjonctif ou conjonctif), les deux pouvant influencer la meilleure façon d'identifier les mots vides. De plus, les langues sud-africaines sont généralement considérées comme ayant peu de ressources, ce qui signifie que la quantité de données disponibles est limitée. Lorsque l'on utilise des méthodes statistiques, pilotées par les données, des ressources limitées peuvent poser un défi supplémentaire.

À côté de l'anglais, l'enquête actuelle inclut trois des douze langues officielles de l'Afrique du Sud :

Afrikaans, qui est une langue germanique (fusionnelle) similaire à l'anglais, mais avec une composition très productive;

isiZulu, une langue Nguni avec une forte agglutination et un style d'écriture conjonctif, ce qui signifie que les mots ont tendance à être plus longs, moins fréquents et plus complexes morphologiquement;

Sesotho, une langue sotho à orthographe disjonctive, entraînant de nombreux mots plus courts et très ambigus.

En appliquant les mêmes mesures statistiques et combinaisons de mesures à ces différentes langues, nous espérons identifier des stratégies réussies pour l'identification des mots vides dans toutes ces langues linguistiquement diverses.

## 3 Méthodologie

L'objectif de cette recherche est d'aider à développer des listes de mots vides pour les langues qui n'en possèdent pas encore. Ici, nous étudions si les caractéristiques extraites d'un corpus peuvent aider à identifier (au minimum, une liste préliminaire de) mots vides. Pour évaluer notre approche, nous utilisons des listes de mots vides existantes, et pour mieux comprendre l'impact des propriétés orthographiques ainsi que linguistiques sur l'utilité des caractéristiques, nous testons notre approche sur quatre langues différentes, à savoir l'anglais (pour les évaluations initiales), l'afrikaans, l'isiZulu et le sesotho (voir la section 2.3 pour plus de détails). Nous commençons avec un corpus de référence général existant et une liste de mots vides pour chaque langue et nous extrayons des caractéristiques statistiques de mot (longueur du mot, TF, NTF, DF, IDF, les valeurs transformées en logarithmes de ces métriques, et diverses formes de TF-IDF). Sur la base de ces caractéristiques, nous entraînons des modèles statistiques pour identifier automatiquement les mots vides. Nous évaluons ensuite les modèles par rapport aux listes de mots vides existantes pour déterminer quelles caractéristiques contribuent le plus à l'identification des mots vides.

## 3.1 Données

## 3.1.1 Corpora

Pour l'anglais, le Corpus Brown (le Corpus standard de l'anglais américain édité actuel) a été utilisé pour calculer les caractéristiques. Il s'agissait du premier corpus de texte général lisible par ordinateur, compilé par Kučera et Francis (1967). Il contient 933 698 mots (après avoir filtré la ponctuation et les mots contenant des chiffres) de prose éditée en anglais américain imprimée en 1961 et couvre quinze genres, par exemple, le reportage de presse, les éditoriaux, la religion, les compétences et les loisirs, et la science-fiction. Les données de corpus sont divisées en 500 documents avec une moyenne de 1867,4 (écart-type (SD): 57,4) mots filtrés. Même s'il s'agit d'un corpus plus ancien, sa structure se prête à tester différentes variantes TF-IDF qui nécessitent des données au niveau du document liées à des statistiques de mots (comme décrit dans la section 3.2).

Pour les trois langues sud-africaines, nous avons extrait des articles des archives de Wikipédia 2025. Wikipedia est une encyclopédie collaborative couvrant un large éventail de concepts et de domaines, et elle est accessible aux humains et aux ordinateurs. Cela en fait un bon corpus à usage général (Mehdi et al., 2017). Chaque article est interprété comme un document individuel. Les articles ont été extraits de la version XML, convertis en documents texte UTF-8 simples, et la ponctuation et les chiffres ont été supprimés. Le tableau 1 donne un aperçu des quatre corpus, y compris leur source, leur langue, le nombre de documents inclus, le nombre total de mots, ainsi que la moyenne et l'écart-type pour le nombre de mots par document.

## 3.1.2 Listes de mots vides pour l'évaluation

Pour évaluer l'efficacité de différentes caractéristiques et combinaisons de caractéristiques pour identifier les (potentiels) mots vides, nous utilisons les listes de mots vides existantes comme données de référence. Pour l'anglais, nous avons choisi d'utiliser la liste de mots vides standard NLTK avec 127 termes (Bird et al., 2009), une ressource largement utilisée dans la communauté TAL.

Tableau 1 : Aperçu des corpus utilisés, nombre total de documents, nombre de mots par corpus, moyenne et écart type du nombre de mots par document (après élimination de la ponctuation et des mots contenant des chiffres) pour chacune des langues.

p05-01.png

Tableau 2 : Vue d'ensemble du nombre de mots figurant sur les listes de mots vides utilisées pour l'évaluation dans nos expériences, par langue et par source.

p05-02.png

Comme discuté dans la Section 2.2, peu de listes de mots vides sont disponibles pour les langues sud-africaines. Une collection de listes de mots vides pour les langues sud-africaines est celle recueillie par Tatman (2017) utilisant le projet African Storybook comme corpus pour extraire des listes de fréquence et identifier les mots vides (également cité dans Emezue et al. (2023)). Malheureusement, aucun détail supplémentaire n'est donné sur les critères utilisés pour ajouter un mot à la liste de mots vides. African Storybook contient des livres d'images pour enfants visant à améliorer la littératie précoce. Cela pourrait limiter la diversité lexicale et la richesse du corpus source. Les listes résultantes contiennent un petit nombre de mots vides : 51 pour l'Afrikaans, 31 pour le Sesotho, et 29 pour l'isiZulu (voir Tableau 2).

Pour l'afrikaans, Van Huyssteen (2021) présente une source alternative avec quatre types différents de listes de mots vides basées sur le corpus Taalkommissie (Taalkommissie van die Suid-Afrikaanse Akademie vir Wetenskap en Kuns, 2011), un corpus stratifié de 60 millions de mots présentant une grande variété de genres et de domaines. Les critères de sélection utilisés pour identifier les mots vides comprennent, entre autres, la longueur du mot, la fréquence du mot, les informations sur les catégories grammaticales et la valeur de Zipf, ainsi que la curation qualitative. En tant que liste d'évaluation supplémentaire, nous utilisons la liste complète de 253 mots vides de Van Huyssteen (2021), qui inclut certains termes non afrikaans.

## 3.2 Configuration expérimentale et caractéristiques

Les expériences décrites ici comportent deux étapes. Tout d'abord, pour chaque mot du corpus, nous calculons 25 caractéristiques, à savoir neuf caractéristiques principales énumérées dans le tableau 3 et seize produits par paires de la fréquence des termes (tf_n, tf_l, ntf_n et ntf_l) et de la fréquence des documents (df, log_df, idf et log_idf) comme mesures d'interaction. En plus des caractéristiques, nous incluons une information indiquant si le mot figure dans la liste de mots vides considérée comme variable cible. Deuxièmement, nous créons des modèles de régression logistique avec ces caractéristiques. En faisant varier les caractéristiques utilisées et en employant la régression logistique à réseau élastique (Zou et Hastie, 2005), nous pouvons tester les contributions (ou l'efficacité) des différentes caractéristiques pour identifier les mots vides. La métrique d'évaluation initialement utilisée est la surface sous la courbe des caractéristiques de fonctionnement du récepteur (AUC), qui donne une indication de la capacité d'un modèle de classification à distinguer entre les classes, dans ce cas, séparer les mots vides des non-mots vides (Fawcett, 2006). Cependant, après avoir trouvé les caractéristiques les plus appropriées, nous fournissons la précision, le rappel et les scores F1 plus détaillés des modèles les plus performants.

Après avoir identifié le modèle le plus efficace, nous comparons également les résultats des modèles avec les mêmes caractéristiques sur les différentes langues. Cela permet de comprendre la stabilité des caractéristiques entre les langues.

## 3.3 Sélection des caractéristiques sur les données anglaises

Le processus de sélection des caractéristiques se compose de deux phases. Tout d'abord, nous analysons tous les modèles sur le corpus Brown en anglais et la liste de mots vides NLTK correspondante. Sur la base des résultats de ces analyses, nous appliquons les paramètres des meilleurs modèles (basés sur les données en anglais) aux trois corpus de langues africaines et aux listes de mots vides.

Pour les modèles anglais, nous avons ajusté des modèles de régression logistique elastic net (avec le paramètre de mélange α fixé à 0,5) afin de prédire le statut de mot vide à partir de la liste des neuf caractéristiques à effet principal, étendue de seize caractéristiques d'interaction (le produit des quatre caractéristiques de fréquence des mots et des quatre caractéristiques de fréquence des documents) (Tableau 3). Beaucoup de ces caractéristiques sont colinéaires, puisqu'elles sont des transformations ou des recalibrages des mêmes fréquences sous-jacentes, et les termes d'interaction sont des produits de celles-ci. La régression à réseau élastique est appropriée car la composante ridge réduit les coefficients des caractéristiques corrélées ensemble et stabilise leurs estimations. Le composant lasso peut mettre les coefficients redondants à zéro. Comme la pénalité de réseau élastique est sensible à l'échelle des caractéristiques, toutes les caractéristiques sont standardisées en interne par le package glmnet et renvoient des coefficients à l'échelle originale.

Tableau 3 : Aperçu des neuf caractéristiques à effet principal.

p06-01.png

Comme les mots-vides ne constituent qu'une petite partie des mots du corpus (0,32 %), une validation croisée stratifiée en cinq parties est utilisée pour préserver le ratio de classe au sein de chaque pli, et une pondération de classe par fréquence inverse est appliquée lors de l'ajustement du modèle pour contrer ce déséquilibre (Kuhn et Johnson, 2013). Les ensembles de caractéristiques ont été comparés selon leur AUC moyenne en validation croisée sur dix graines, chaque graine produisant une affectation de plis stratifiés aléatoires différente ; pour chaque modèle, nous avons utilisé le maximum de l'AUC moyenne en validation croisée le long du chemin λ.

Un modèle primaire contenant les neuf caractéristiques d'effet principal est comparé au modèle complet, qui comprend également les seize termes d'interaction. Le modèle principal plus simple surpasse légèrement le modèle complet pour l'AUC en validation croisée (99,22 et 99,21, respectivement). L'inspection des coefficients ajustés montre que les deux modèles convergent sur les mêmes caractéristiques sous-jacentes, en particulier la caractéristique de longueur de mot, une mesure de fréquence et une mesure de fréquence de document. (Les poids des modèles sont fournis dans le Tableau 8 en Annexe A.) Le modèle complet répartit ce signal sur les caractéristiques d'interaction plutôt que de révéler une structure supplémentaire (ce qui est probablement dû au fait que les caractéristiques d'interaction ne fournissent aucune information intrinsèquement nouvelle par rapport aux caractéristiques d'effet principal). Dans ce contexte, les analyses ultérieures n'utilisent que le modèle primaire contenant les neuf caractéristiques à effet principal.

En se concentrant sur les neuf caractéristiques à effet principal, six combinaisons de ces caractéristiques sont comparées, y compris les versions brutes, normalisées et transformées en logarithme des caractéristiques de fréquence et de fréquence de document (voir Tableau 4). La performance prédictive est très cohérente entre les combinaisons, avec l'AUC variant étroitement entre 99,04 et 99,22. Les modèles incluant des caractéristiques normalisées ou transformées en logarithme égalent ou dépassent systématiquement leurs homologues bruts, incitant ainsi à une recherche plus approfondie du plus petit ensemble de caractéristiques qui conserve une performance comparable.

Pour trouver le plus petit ensemble de caractéristiques qui fonctionne encore bien, cinq combinaisons de caractéristiques réduites supplémentaires sont comparées : trois modèles avec deux caractéristiques chacun et deux modèles avec trois caractéristiques chacun. Comme nous pouvons le voir dans le tableau 5, un modèle à trois caractéristiques comprenant la longueur du mot, le logarithme de la fréquence des termes et le logarithme de la fréquence des documents, appelé modèle de base, a obtenu des performances équivalentes à celles du modèle primaire à neuf caractéristiques (AUC 99,20 contre 99,22) et à une variante remplaçant la version logarithmique par la fréquence inverse de document (modèle core_idf 99,21). La suppression de la longueur (modèle tf_log_df_log) a réduit les performances un peu plus (AUC 99,10), suggérant que la longueur devrait être conservée comme caractéristique.

Tableau 4 : Six combinaisons des prédicteurs de l'effet principal avec l'AUC moyenne.

p07-01.png

Tableau 5 : Combinaisons de caractéristiques réduites avec l'AUC moyenne.

p07-02.png

Tableau 6 : AUC moyenne en validation croisée pour les modèles de base par rapport aux modèles principaux, par langue.

p07-03.png

## 4 Résultats, évaluation et discussion

Après la sélection des caractéristiques sur les données en anglais, nous rapportons maintenant nos résultats. Comme décrit ci-dessus, le modèle principal avec les neuf principales caractéristiques ainsi que le modèle central avec les trois caractéristiques les plus prédictives fonctionnent bien avec un AUC de 99,22 et 99,20 pour l'anglais et réussissent ainsi à identifier les mots vides. Pour l'afrikaans, l'isiZulu et le sesotho, les modèles principaux (neuf caractéristiques) et centraux (trois caractéristiques) ont été exécutés pour une comparaison de l'AUC. Le modèle central a fonctionné de manière équivalente au modèle principal pour toutes les langues, avec de légères différences dans l'AUC moyen (voir Tableau 6).

Le résultat de l'AUC de 99,99 pour la liste de mots vides en afrikaans de Tatman (2017) obtenu doit être interprété avec prudence. L'inspection par rapport au rang de fréquence dans le corpus a montré que 40 des 50 mots vides figuraient parmi les 150 types de mots les plus fréquents, les mots vides restants étant répartis sur une longue queue (jusqu'au rang 873). La liste de mots vides n'est donc pas définie par un seuil de fréquence strict, mais en raison de sa forte pondération vers les mots les plus fréquents du corpus, les caractéristiques dérivées de la fréquence sont hautement prédictives de l'appartenance à la liste. Cette performance quasi parfaite ne doit pas être interprétée comme une preuve d'un critère de mot vide plus cohérent ; elle reflète plutôt les propriétés compositionnelles de la liste elle-même.

Avec la faible prévalence des mots vides dans les données, la métrique AUC seule n'est pas un prédicteur optimal de la performance. Par conséquent, des évaluations hors-pli imbriquées du modèle de base à trois caractéristiques sont exécutées. Pour chacune des dix graines aléatoires, les mots ont été divisés en cinq plis extérieurs stratifiés. Au sein de chaque pli extérieur, λ a été sélectionné en utilisant une validation croisée interne à cinq plis sur les données d'entraînement uniquement, et des prédictions ont été générées pour le pli réservé. Ces prédictions ont été regroupées pour obtenir une probabilité hors-pli par mot par graine. ROC-AUC, précision, rappel et score F1 ont ensuite été calculés. La précision, le rappel et le score F1 ont été calculés en utilisant un seuil de probabilité de 0,5 : les mots avec des probabilités prédites ≥ 0,5 ont été classés comme mots vides, et ceux avec des probabilités < 0,5 comme non-mots vides. Une pondération de classe par fréquence inverse a été utilisée lors de l'ajustement du modèle pour traiter le déséquilibre des classes. Les graines aléatoires ont déterminé les assignations de plis, et les valeurs rapportées sont des moyennes sur les dix graines. Le tableau 7 présente les résultats pour chaque langue et liste de mots d'arrêt.

La moyenne du modèle de base anglais pour les dix graines était de 6,14 pour la précision, 93,46 pour le rappel et 11,53 pour le score F1 (voir le tableau 7). Cela indique que la plupart des mots signalés par le modèle comme des mots vides étaient des faux positifs (précision faible), mais en même temps, le modèle réussit à identifier la plupart des vrais mots vides (rappel élevé). Comme pour le corpus Brown en anglais, le rappel est resté constamment élevé pour les trois langues africaines (91,36–100), tandis que la précision était faible dans tous les cas et notablement plus faible que pour l'anglais pour l'isiZulu et les mots vides Afrikaans de Van Huyssteen (2021) (<1). Compte tenu du très petit nombre de mots vides pour le Sesotho (n = 31) et l'isiZulu (n = 29), ces estimations de précision doivent être traitées avec prudence. Le schéma de rappel élevé et de précision faible, cependant, est cohérent avec la faible prévalence des mots vides pour les différentes langues, suggérant donc que les modèles pourraient être mieux adaptés au classement des mots vides candidats pour une revue manuelle qu'à une classification binaire non supervisée (Kumova Metin et Karaoğlan, 2017).

Tableau 7 : Performance hors pli du modèle de base, moyenne sur dix graines, par langue.

p08-01.png

Globalement, les modèles statistiques des caractéristiques de mots vides testés dans cette étude se comportent de manière cohérente pour les quatre langues étudiées. Cela a plusieurs implications. Premièrement, cela confirme l'influence de plusieurs caractéristiques générales de mots vides largement rapportées dans la littérature existante, y compris la longueur du mot, la fréquence du mot et la fréquence du document (de Keyser, 2012; Fox, 1989; Kucukyilmaz et Akin, 2024; Lo et al., 2005). Ces caractéristiques relativement basiques aident déjà à identifier les mots vides potentiels, mais les caractéristiques ne sont pas particulièrement fortes en ce sens que de nombreux mots non-vides sont marqués comme mots vides.

Deuxièmement, les caractéristiques distinctives sont cohérentes à travers les différents corpus linguistiques testés. Cela indique que même le corpus de la plus petite taille, le corpus Sesotho (±280 000 mots), est suffisant pour obtenir des résultats fiables pour identifier les stopwords. Une raison pour cela peut être que la plupart des stopwords se trouvent dans la tête de la courbe de Zipf. Un petit corpus fournit déjà une tête fiable, ce qui rend l'identification des stopwords dans cette partie de la courbe possible.

Troisièmement, les caractéristiques les plus importantes sont également cohérentes entre les langues. Cela suggère, de manière surprenante, que l'orthographe de la langue n'est pas un facteur important dans l'approche. Alors que l'on peut s'attendre à ce que l'orthographe ait un impact majeur sur la courbe de Zipf de la langue (par exemple, les langues disjonctives auront probablement des mots courts, sans contenu, dans la tête de la courbe de Zipf, tandis que les langues conjonctives auront très probablement déjà des mots de contenu dans la tête de la courbe), pour les mots vides, cela ne semble pas avoir un impact majeur. Cependant, il se peut aussi que dans ce cas la caractéristique de fréquence de document ait un effet plus important car les stopwords sont généralement trouvés dans différents documents.

## 5 Conclusion

Dans cet article, nous avons présenté une investigation sur la recherche de statistiques de mots dans un corpus qui nous permettent d'identifier automatiquement les stopwords pour l'anglais, l'afrikaans, l'isiZulu et le sesotho. Au total, 25 caractéristiques (neuf caractéristiques simples et seize caractéristiques combinées) ont été testées avec des modèles de régression logistique pour identifier les meilleures caractéristiques prédictives pour les stopwords. L'étude a établi que les stopwords représentent un groupe minoritaire au sein des corpus naturels en termes de nombre de mots uniques. L'évaluation standard et les routines d'ajustement sur une telle distribution seront biaisées vers la classe majoritaire. La recherche a révélé que cela peut être géré avec une approche de réseau élastique combinée à une pondération de classe de fréquence inverse préférentielle envers les stopwords, et une validation croisée stratifiée sur plusieurs tours.

Notre étude a montré que les (combinaisons de) neuf caractéristiques individuelles sélectionnées sont des prédicteurs utiles, et qu'un modèle ne contenant que trois caractéristiques, à savoir la longueur du mot, une mesure de la fréquence des mots et une mesure de la fréquence des documents, donne de bons résultats d'identification. En outre, tant pour l'anglais que pour les trois langues sud-africaines, l'afrikaans, l'isiZulu et le Sesotho, lorsque les mêmes caractéristiques sont utilisées, les modèles produisent des résultats similaires. Cela est indépendant de la quantité de données disponibles (taille du corpus) ainsi que du type d'orthographe. Pour les quatre langues, le rappel (identification de tous les mots vides) est élevé, mais la précision (choix des mots vides corrects) est plutôt faible. Cela signifie que les modèles peuvent être utilisés comme un filtre pour identifier les mots vides potentiels, mais pour la sélection finale, une validation humaine est nécessaire.

Les travaux futurs pourront étendre cette recherche en étudiant d'autres mesures statistiques, telles que la divergence de Kullback–Leibler, l'entropie ou les graphes de réseau, afin de possiblement améliorer la précision lors de l'application de modèles statistiques à des corpus pour l'identification automatique de mots vides.

## Notes

1 Saal et Fourie (2021, p. 1120) définissent les stopwords comme: "woorde wat semanties byna geheel en al verbleek het en deur sprekers gebruik word om hulself tyd te gee om hul woorde agtermekaar te kry" [mots qui sont sémantiquement presque totalement blanchis et sont utilisés par les locuteurs pour se donner le temps de rassembler leurs mots].

2 https://www.nltk.org/

3 https://github.com/masakhane-io/masakhanePreprocessor/tree/main/african-stopwords

4 https://dumps.wikimedia.org/

5 https://www.africanstorybook.org

6 Notez que les résultats du tableau 7 sont calculés sur des données non vues, mises de côté, comparés aux résultats des tableaux précédents qui montrent le maximum de l'erreur moyenne en validation croisée pour chaque valeur de λ, ce qui conduit à des résultats optimistes.

## Références

Harry Tursulistyono Yani Achsan, Heru Suhartanto, Wahyu Catur Wibowo, Deshinta A. Dewi, and Khairul Ismed. 2023. Automatic extraction of Indonesian stopwords. International Journal of Advanced Computer Science and Applications, 14(2):166–171.

Abayomi O Agbeyangi. 2026. Text detoxification in isiXhosa and Yorùbá: A cross-lingual machine learning approach for low-resource African languages. arXiv preprint arXiv:2601.05624.

Felermino DMA Ali, Gabriel de Jesus, Henrique Lopes Cardoso, Sérgio Nunes, and Rui Sousa-Silva. 2024. Network-based approach for stopwords detection. In Proceedings of the 16th International Conference on Computational Processing of Portuguese, volume 2, pages 55–63.

Vicenç Parisi Baradad and Alexis-Michel Mugabushaka. 2015. Corpus specific stop words to improve the textual analysis in scientometrics. In Proceedings of ISSI, pages 999–1005.

Abubakar Salisu Bashir, Abdulkadir Abubakar Bichi, and Alhassan Adamu. 2024. Automatic construction of generic Hausa language stop words list using term frequency-inverse document frequency. Journal of Electrical Systems and Information Technology, 11(58).

Steven Bird, Ewan Klein, and Edward Loper. 2009. Natural language processing with Python: analyzing text with the natural language toolkit. O'Reilly Media, Inc.

Piet de Keyser. 2012. Techniques applied in automatic indexing of text material. In Indexing, Chandos Information Professional Series, chapter 3, pages 65–78. Chandos Publishing.

Gene Diaz. 2016. Stopwords ISO project.

Rachel E. Dubit and Annie K. Lamar. 2024. Era- and genre-specific stop word lists for low-resource computational research: A classical Latin exemplum. Journal of Open Humanities Data, 10.

Chris Emezue, Hellina Nigatu, Cynthia Thinwa, Helper Zhou, Shamsuddeen Muhammad, Lerato Louis, Idris Abdulmumin, Samuel Oyerinde, Benjamin Ajibade, Olanrewaju Samuel, Oviawe Joshua, Emeka Onwuegbuzia, Handel Emezue, Ifeoluwatayo A. Ige, Atnafu Lambebo Tonja, Chiamaka Chukwuneke, Bonaventure F. P. Dossou, Naome A. Etori, Mbonu Chinedu Emmanuel, and 3 others. 2023. The African stopwords project: curating stopwords for African languages. arXiv preprint arXiv:2304.12155.

Tom Fawcett. 2006. An introduction to ROC analysis. Pattern Recognition Letters, 27(8):861–874.

Stefano Ferilli. 2021. Automatic multilingual stopwords identification from very small corpora. Electronics, 10(17):2169.

Christopher Fox. 1989. A stop list for general text. SIGIR Forum, 24(1-2):19-21.

Sonam Gandotra and Bhavna Arora. 2018. Functional words removal techniques: A review. In Fifth International Conference on Parallel, Distributed and Grid Computing (PDGC), pages 546–550. IEEE.

Jashanjot Kaur and P Kaur Buttar. 2018. A systematic review on stopword removal algorithms. International Journal on Future Revolution in Computer Science & Communication Engineering, 4(4):207–210.

Tayfun Kucukyilmaz and Tayfun Akin. 2024. A feature-based approach on automatic stopword detection. In Intelligent Systems and Applications (IntelliSys), pages 51–67. Springer Nature Switzerland.

Max Kuhn and Kjell Johnson. 2013. Remedies for severe class imbalance. In Max Kuhn and Kjell Johnson, editors, Applied Predictive Modeling, pages 419–443. Springer New York.

Senem Kumova Metin and Bahar Karaoğlan. 2017. Stop word detection as a binary classification problem. Anadolu University Journal of Science and Technology A - Applied Sciences and Engineering, 18(2):346–359.

Henry Kučera and W. Nelson Francis. 1967. Computational analysis of present-day American English. Providence, Brown University Press, Providence, USA.

Dhara J. Ladani and Nikita P. Desai. 2020. Stopword identification and removal techniques on TC and IR applications: A survey. In 6th International Conference on Advanced Computing and Communication Systems (ICACCS), pages 466–472. IEEE.

Rachel Tsz-Wai Lo, Ben He, and Iadh Ounis. 2005. Automatically building a stopword list for an information retrieval system. Journal on Digital Information Management, 5:17–24. Special Issue on the 5th Dutch-Belgian Information Retrieval Workshop (DIR).

Masoud Makrehchi and Mohamed S Kamel. 2008. Automatic extraction of domain-specific stopwords from labeled documents. In European Conference on Information Retrieval, pages 222–233. Springer.

Yassir Matrane, Faouzia Benabbou, Zineb Ellaky, and Chaimae Zaoui. 2025. An automatic stop words removal in Maghrebi Arabic dialect text classification using part of speech tagging. In Innovations in Smart Cities Applications, volume 8, pages 187–196. Springer Nature Switzerland.

Mohamad Mehdi, Chitu Okoli, Mostafa Mesgari, Finn Årup Nielsen, and Arto Lanamäki. 2017. Excavating the mother lode of human-generated text: A systematic review of research that uses the Wikipedia corpus. Information Processing and Management, 53(2):505–529.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alípio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, and 8 others. 2023. Afrisenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 conference on Empirical Methods in Natural Language Processing, pages 13968–13981. Association for Computational Linguistics.

Oluwafemi Oriola and Eduan Kotzé. 2020. Evaluating machine learning techniques for detecting offensive and hate speech in South African tweets. IEEE Access, 8:21496–21509.

Martin F Porter. 2001. Snowball: A language for stemming algorithms.

E. Saal and A. Fourie. 2021. "dit en dat" en "al daai goed": 'n korpuslinguistiese ondersoek na pragmatiese merkers in gesproke Afrikaans. Tydskrif vir Geesteswetenskappe, 61(4-1):1112–1128.

Serhad Sarica and Jianxi Luo. 2021. Stopwords in technical language processing. PLOS ONE, 16(8):e0254937.

Taalkommissie van die Suid-Afrikaanse Akademie vir Wetenskap en Kuns. 2011. Taalkommissiekorpus 1.1. Technical report, Centre for Text Technology (CText), North-West University, Potchefstroom, South Africa.

Elsabé Taljard and Gilles-Maurice De Schryver. 2002. Semi-automatic term extraction for the African languages, with special reference to Northern Sotho. Lexikos, 12(1):44–74.

Rachael Tatman. 2017. Stopword lists for African languages.

Ye Kyaw Thu and Thepchai Supnithi. 2023. Embedding meets frequency: Novel approaches to stopword identification in Burmese. In 18th International Joint Symposium on Artificial Intelligence and Natural Language Processing (iSAI-NLP), pages 1–6. IEEE.

Houcemeddine Turki, Naome A Etori, Mohamed Ali Hadj Taieb, Abdul-Hakeem Omotayo, Chris Chinenye Emezue, Mohamed Ben Aouicha, Ayodele Awokoya, Falalu Ibrahim Lawan, and Doreen Nixdorf. 2024. Text categorization can enhance domain-agnostic stopword extraction. In International Conference on Language Processing and Knowledge Management, pages 122–132. Springer.

Gerhard Van Huyssteen. 2021. Afrikaans stoplist for corpus research 1.0.

Menno Van Zaanen and Alena Witzlack-Makarevich. 2025. Stop words in Khoekhoe. Journal of the Digital Humanities Association of Southern Africa (DHASA), 6(2).

W. John Wilbur and Karl Sirotkin. 1992. The automatic identification of stop words. Journal of Information Science, 18(1):45–55.

Hui Zou and Trevor Hastie. 2005. Regularization and variable selection via the elastic net. Journal of the Royal Statistical Society Series B: Statistical Methodology, 67(2):301–320.

## A Annexe

Tableau 8 : Coefficients de la régression logistique à réseau élastique : modèles principaux et complets.

p11-01.png
