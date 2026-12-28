> Machine translation (fr) of "Social Mobility and Phonetic Change in South African Indian English: Retroflexion and GOOSE-Fronting in Potchefstroom and Mohadin" by Angel Nyoni, Ian Bekker, Alfred Kondoro, https://upjournals.up.ac.za/index.php/dhasa/article/view/6731, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mobilité sociale et changement phonétique dans l'anglais sud-africain indien : rétroflexion et avancée de GOOSE à Potchefstroom et Mohadin

Angel Nyoni, Ian Bekker, Alfred Kondoro

**Affiliations**  
Angel Nyoni  
Ian Bekker  
Alfred Malengo Kondoro  
North-West University  
North-West University  
Hanyang University  
Potchefstroom, South Africa  
Potchefstroom, South Africa  
Seoul, South Korea  
  
  


## Résumé

Cet article examine la variation linguistique dans l'anglais sud-africain indien (SAIE) dans le cadre d'un effort plus large visant à documenter et à préserver numériquement les voix marginalisées en Afrique du Sud post-apartheid. En se concentrant sur Potchefstroom et le township historiquement ségrégué de Mohadin, l'étude examine deux variables phonétiques clés : la rétroflexion et la voyelle GOOSE. L'analyse repose sur 32 locuteurs stratifiés par âge, genre et classe sociale. Les données ont été recueillies au moyen d’entrevues sociolinguistiques laboviennes et analysées à l’aide de PRAAT et de RStudio. Les t-tests de Welch et les arbres d'inférence conditionnelle (ctrees) ont été utilisés pour explorer comment la mobilité interethnolinguistique, le genre et la classe sociale façonnent la variation phonétique. Les résultats révèlent des déplacements sociophonétiques significatifs, avec les jeunes locuteurs et les femmes à Potchefstroom menant un mouvement vers des prononciations de l'anglais plus standardisées, tandis que les femmes âgées à Mohadin maintiennent des schémas de parole traditionnels. En combinant une sociophonétique quantitative rigoureuse avec des outils d'analyse numérique, cette recherche met en lumière le potentiel des Humanités Numériques pour documenter et amplifier les identités linguistiques marginalisées. Elle contribue aux discussions en cours sur la décolonisation des connaissances en mettant en avant des communautés peu étudiées et en démontrant comment les données linguistiques archivées numériquement peuvent informer des modèles inclusifs et culturellement ancrés de changement et de variation linguistique.

## 1 Introduction

La relation entre la langue, l'identité et le changement social fait de la sociophonétique un domaine d'étude important pour les humanités numériques (DH) en Afrique du Sud post-apartheid (Lafon et Mongezi, 2019 ; Mahlangu et Dlamini, 2019 ; Bianco et al., 2025). La variation linguistique reflète l'identité culturelle et la mobilité sociale, offrant des perspectives précieuses sur les communautés marginalisées dont les voix sont souvent exclues des recherches et des archives grand public (Lafon et Mongezi, 2019 ; Mahlangu et Dlamini, 2019). Dans le domaine des anglais du monde, l'anglais sud-africain indien (SAIE) a été reconnu comme une variété nativisée façonnée par la ségrégation historique, le multilinguisme et la mobilité interethnique (Mesthrie, 2010). Pourtant, la plupart des études se concentrent sur les zones métropolitaines comme Durban et Le Cap, laissant les communautés semi-urbaines et rurales sous-représentées.

Potchefstroom et son township historiquement désigné, Mohadin, présentent un site unique pour explorer la dynamique sociale du changement linguistique. Établie historiquement sous les politiques résidentielles de l'apartheid, Mohadin a servi de township indien ségrégué où les traditions culturelles et les formes de parole conservatrices ont persisté malgré les contacts croissants avec l'anglais sud-africain (SAE) mainstream (Rooy, 2009; Jimenez, 2023).

Cet article examine la variation sociophonétique dans le SAIE au sein de ces deux communautés, en se concentrant sur la rétroflexion de /t/ et /d/ et l'antériorisation de GOOSE. Utilisant PRAAT et RStudio pour l'analyse acoustique et statistique, l'étude applique des méthodes sociophonétiques quantitatives, y compris les t-tests de Welch et les arbres d'inférence conditionnelle (ctrees), pour étudier comment le sexe, l'âge et la classe sociale façonnent la variation. Les résultats montrent que les jeunes locuteurs et les femmes à Potchefstroom mènent un changement vers des prononciations plus standardisées, tandis que les femmes plus âgées à Mohadin conservent des formes traditionnelles, reflétant des dynamiques culturelles et sociales plus larges.

En combinant l’analyse numérique avec la théorie sociolinguistique, cette recherche met en évidence le potentiel de la DH pour documenter les voix marginalisées et contribuer à décoloniser les connaissances. La création de dossiers numériques de ces communautés de la parole sous-étudiées fournit non seulement des informations linguistiques, mais également un cadre pour des projets de DH inclusifs et culturellement fondés en Afrique australe (Lafon et Mongezi, 2019).

Le droit d'auteur reste avec les auteurs.

## 2 Travaux connexes

La relation entre la variation linguistique et les facteurs sociaux tels que l'ethnicité, l'âge, le genre, la classe sociale et le lieu a été largement discutée en sociolinguistique et constitue la base de la compréhension des voix marginalisées en Afrique du Sud post-apartheid. Les études fondatrices de la sociolinguistique variationniste, commençant par les premiers travaux de Labov sur Martha's Vineyard (Labov, 1963), ont démontré que les facteurs sociaux influencent fortement le changement linguistique et que les femmes et les jeunes locuteurs mènent souvent les innovations (Labov, 1990; Tagliamonte, 2012). Ces constatations sont reprises dans des études longitudinales et temporelles plus récentes qui montrent que le changement linguistique est socialement stratifié et souvent dirigé par des locuteurs de la classe moyenne dans des contextes semi-urbains et urbains (Labov, 2001; Trudgill, 1974).

L'ethnicité joue un rôle central dans la structuration de la variation linguistique, les ethnolectes servant de marqueurs cruciaux de l'identité culturelle (Fishman, 1999; Hall et Bucholtz, 1995). Des ethnolectes comme l'anglais vernaculaire afro-américain (AAVE), l'anglais chicano et le singlish illustrent comment les variétés linguistiques encodent l'appartenance culturelle et l'expérience sociale partagée (Labov, 1972; Fought, 2003; Gupta, 1994). Dans les contextes postcoloniaux, les ethnolectes émergent souvent par le biais de processus de contact linguistique, de mariages mixtes et de multilinguisme, reflétant à la fois le maintien de l'identité patrimoniale et l'adaptation aux normes sociétales dominantes (Bourhis, 1977; O'Toole, 2018). L'anglais sud-africain indien (SAIE) est reconnu comme une variété nativisée dans le cadre plus large des anglais mondiaux, façonnée par une histoire de ségrégation, de mobilité interethnique et de contact avec d'autres variétés d'anglais sud-africain (Mesthrie, 2010, 2017). Bien que les recherches se soient concentrées sur les centres urbains tels que Durban et Le Cap, où la mobilité interethnolinguistique a accéléré la déracialisation de variables phonétiques telles que la voyelle GOOSE (Mesthrie, 2010), les communautés rurales et semi-urbaines restent peu étudiées (Mahlangu et Dlamini, 2019). Ces communautés conservent souvent des caractéristiques phonologiques et phonétiques plus anciennes en raison d’une mobilité plus faible et de réseaux sociaux intra-ethniques plus forts, comme le montrent les études sur les contacts ruraux Sepedi-anglais (Lafon et Mongezi, 2019). L’examen de la SAIE dans de tels contextes donne un aperçu de la façon dont la mobilité et l’intégration sociale post-apartheid remodelent des caractéristiques phonétiques précédemment ethnisées.

Les facteurs sociaux influençant la variation du SAIE concordent avec les résultats plus larges de la sociophonétique. L'ethnicité interagit avec le genre, l'âge et la classe sociale de manière complexe, produisant souvent une variation phonétique socialement significative. L'hypothèse curviligne de Labov (Labov, 2001) et les travaux de Trudgill sur Norwich (Trudgill, 1974) montrent que les innovations linguistiques tendent à provenir des classes sociales intermédiaires, tandis que les formes de parole plus anciennes et plus conservatrices persistent dans les communautés ouvrières et rurales moins mobiles. Le genre se croise également avec ces processus, puisqu'il a été documenté que les femmes dirigent à la fois le « changement d'en bas » (innovations vernaculaires) et adoptent des formes prestigieuses dans le « changement d'en haut » (Labov, 1990; Tagliamonte, 2012). Ces résultats sont pertinents pour le SAIE, où les jeunes femmes dans des contextes semi-urbains ont été observées comme favorisant des prononciations plus standardisées de l'anglais sud-africain, tandis que les femmes plus âgées maintiennent des formes traditionnelles associées à l'identité indienne. L'âge joue également un rôle clé dans le changement phonétique, car les études en temps apparent montrent systématiquement que les jeunes locuteurs adoptent des variantes innovantes plus tôt (Eckert, 1998; Tagliamonte, 2012). Dans les communautés multilingues, la variation intergénérationnelle signale souvent un changement de langue ou un nivellement, car les jeunes locuteurs s'alignent sur les normes de prestige ou les variantes régionales plus larges. Cela est particulièrement significatif dans les communautés sud-africaines semi-urbaines où les contacts interethniques se sont accrus depuis la fin de l'apartheid.

L'émergence des Humanités Numériques (DH) a fourni de nouveaux outils pour documenter et analyser une telle variation sociophonétique, en particulier dans les communautés peu étudiées. La sociophonétique quantitative, combinant l'analyse acoustique et la modélisation statistique, permet l'examen systématique de la variation fine entre les groupes sociaux (Tagliamonte, 2012). PRAAT et RStudio ont été largement adoptés pour une telle analyse, avec les tests t de Welch adaptés à l'hétérogénéité de la variance (Delacre et al., 2017) et les arbres d'inférence conditionnelle (ctrees) fournissant une modélisation robuste des relations non linéaires entre les facteurs sociaux et linguistiques (Hothorn et al., 2006). En Afrique australe, les méthodes DH ont été appliquées pour documenter la variation dans les langues marginalisées, telles que les déplacements de voyelles en zoulou et l'alternance codique chez les bilingues sépedi-anglais (Lafon et Mongezi, 2019; Mahlangu et Dlamini, 2019). Ces approches s'alignent sur les appels à décoloniser la recherche linguistique en archivant les variétés marginalisées et en les rendant accessibles pour les futures recherches et l'utilisation communautaire (Antony et Tramboo, 2023; Arifin et Dewi, 2023). Le SAIE, en particulier dans les plus petites communautés semi-urbaines, représente une lacune cruciale dans cet effort de documentation numérique.

S’appuyant sur ces travaux, cette étude applique des méthodes sociophonétiques numériques pour étudier le SAIE dans les communautés de Potchefstroom et de Mohadin, largement absentes des recherches existantes.

## 3 Méthodologie

Cette étude étudie la rétroflexion et la voyelle GOOSE en anglais indien sud-africain (SAIE) tel que parlé par la communauté indienne de Potchefstroom et Mohadin. La recherche adopte une approche sociophonétique, combinant le contexte socio-historique avec l'analyse acoustique et statistique pour examiner comment l'âge, le sexe et la classe sociale, utilisés comme proxy pour le lieu de résidence, influencent ces variables linguistiques.

## 3.1 Communauté de parole et participants

La communauté indienne de Potchefstroom, historiquement ségréguée sous l'Apartheid, est stratifiée socioéconomiquement dans trois principales zones résidentielles : Mohadin (conservatrice) et la Ville (plus libérale). Un total de 32 participants ont été échantillonnés de manière ciblée, équilibrés par lieu, genre et âge : 16 jeunes adultes (<25 ans) et 16 adultes plus âgés (>45 ans) dans chaque lieu. La division par âge reflète le contraste entre les locuteurs socialisés pendant l'Apartheid et ceux exposés à l'école intégrée post-Apartheid et aux normes de prestige du SAE.

## 3.2 Collecte des données

Les entretiens ont suivi un format sociolinguistique labovien pour susciter à la fois une parole soignée et une parole décontractée. Les participants ont lu un formulaire de consentement et une liste de mots (adaptée de Wells 1982) contenant des items lexicaux cibles et ont participé à des tâches conversationnelles sur la vie quotidienne (par exemple, la coupure de courant). Les enregistrements ont été capturés à l'aide d'un enregistreur Zoom H4n Pro pour assurer des données acoustiques de haute qualité. Un total de 614 tokens rétroflexes (/t, d/) et 620 tokens de la voyelle GOOSE ont été extraits pour l'analyse.

## 3.3 Analyse des données

L'analyse acoustique a été réalisée dans PRAAT. Le délai d'établissement du voisement (VOT) a mesuré la rétroflexion, tandis que les fréquences F2 (normalisées en utilisant la méthode Watt–Fabricius) (Watt et Fabricius, 2003) ont indexé l'antériorisation de GOOSE. Pour contrôler les différences anatomiques, F2 a été normalisé par locuteur, et les tokens ont été catégorisés en utilisant l'échelle W-F de (Mesthrie, 2010). Les facteurs structurels (par exemple, les coronales précédentes, les mots en /j/, les environnements en /l/) ont été codés pour capturer les contraintes phonologiques. L'analyse quantitative a été réalisée dans RStudio à l'aide d'arbres d'inférence conditionnelle (ctrees) pour identifier les prédicteurs sociaux et linguistiques les plus forts de la variation, complétés par les tests t de Welch pour les comparaisons de moyennes de groupe.

## 4 Résultats et discussion

Cette section intègre les résultats sur la rétroflexion (mesurée via le délai d'établissement du voisement, VOT) et l'antériorisation de GOOSE (mesurée via le F2 normalisé) dans l'anglais sud-africain indien (SAIE) tel qu'il est parlé par la communauté indienne de Potchefstroom et Mohadin. En combinant les résultats acoustiques avec l'interprétation sociolinguistique, nous mettons en évidence comment l'âge, le genre et la classe sociale influencent la variation linguistique et le changement potentiel dans cette communauté.

## 4.1 Rétroflexion : VOT dans /d/ et /t/

## 4.1.1 Modèles globaux de VOT

La sonorisation était le prédicteur le plus fort du VOT, avec la consonne voisée /d/ présentant des VOT significativement plus courts (26 ms) que la consonne sourde /t/ (38 ms; t = -6.73, p < 0.001), en accord avec la phonétique générale de l'anglais. Comme le montre la Figure 1, l'accentuation conditionne davantage la production de /d/, tandis que l'âge est le facteur secondaire principal pour /t/. Le genre et la classe sociale n'apparaissent que dans les divisions de niveau inférieur, indiquant des effets plus faibles. Cette hiérarchie donne un large aperçu de la façon dont les facteurs linguistiques et sociaux interagissent, formant la base des analyses détaillées qui suivent.

## 4.1.2 Accentuation et /d/

L'accentuation a significativement façonné la VOT pour /d/, les syllabes accentuées présentant des VOT moyennes plus longues (34 ms) que les syllabes non accentuées (24 ms ; t = -2,42, p = 0,018). Cela suggère que les contextes accentués impliquent une articulation plus claire et plus délibérée (moins de rétroflexion), tandis que les syllabes non accentuées conservent les variantes rétroflexées traditionnelles. Les résultats illustrent des gammes VOT plus étroites pour les contextes non accentués, ce qui indique une cohérence dans l'articulation traditionnelle.

## 4.1.3 Genre et classe sociale dans /d/

Les effets du genre étaient les plus évidents dans les syllabes non accentuées. Les femmes ont articulé /d/ avec des VOT moyens plus courts (22 ms) que les hommes (28 ms; p = 0,002), indiquant une rétention plus forte de la rétroflexion. La classe sociale a affiné ce schéma : les femmes Mohadin ont présenté les VOT les plus courts (19 ms), tandis que les femmes de Town ont produit des /d/ plus longs, moins rétroflexés (24 ms). Chez les hommes, le schéma s'est inversé : les hommes Mohadin ont produit des VOT significativement plus longs (35 ms) que les hommes de Town (21 ms; p < 0,001), reflétant une accommodation aux variantes non rétroflexées dans le cadre plus conservateur de Mohadin. Ces résultats remettent en question les tendances sociolinguistiques typiques où les hommes conservent des caractéristiques traditionnelles, suggérant que le contact social externe influence les normes de la parole masculine.

Tableau 1: VOT moyenne (ms) pour /d/ dans les syllabes non accentuées par sexe et classe sociale

p04-01.png

## 4.1.4 Âge, sexe et classe sociale en /t/

Pour /t/, l'âge était le principal déterminant, les locuteurs plus jeunes (≤25 ans) présentant des VOT significativement plus longs (42 ms) que les locuteurs plus âgés (≥45 ans ; 34 ms ; p = 0,002). Les VOTs plus longs chez les locuteurs plus jeunes reflètent un éloignement de la rétroflexion, tandis que les VOTs plus courts des locuteurs plus âgés indiquent une plus forte rétention de la rétroflexion traditionnelle. La classe sociale a eu le plus grand effet parmi les locuteurs plus âgés, les locuteurs de Town produisant des VOTs plus longs (42 ms) que les locuteurs de Mohadin (25 ms; p < 0,001). Le genre a davantage différencié ces schémas : à Town, les femmes plus âgées ont montré les VOT les plus longs (50 ms) comparées aux hommes (33 ms), suggérant que les femmes mènent la standardisation. À Mohadin, les hommes plus âgés ont produit des VOT plus longs (30 ms) que les femmes (22 ms), indiquant que les femmes Mohadin restent les plus fortes conservatrices des formes rétroflexées.

Dans l'ensemble, l'analyse de VOT montre des interactions complexes de facteurs sociaux : les femmes de Mohadin restent conservatrices, tandis que les femmes de Town adoptent des variantes prestigieuses ; les jeunes locuteurs, dans toutes les localités, mènent le changement vers une moindre rétroflexion.

## 4.2 Antériorisation de GOOSE (analyse F2)

## 4.2.1 Effets des allophones et de la classe sociale

L'allophone était le prédicteur le plus fort de l'antériorisation de GOOSE. L'environnement précédé de /j/ a montré les valeurs F2 les plus élevées (1.405 normalisées), confirmant les contextes d'antériorisation établis. La classe sociale a influencé de manière significative le F2 uniquement pour l'allophone « a » (/r/ et /l/ précédant GOOSE) : les locuteurs de Town présentaient un F2 plus élevé (0,917) que les locuteurs de Mohadin (0,824 ; p = 0,01), ce qui indique une plus grande antériorisation chez les résidents de Town (Figure 3).

Tableau 2: F2 normalisé pour l'allophone 'a' de GOOSE par classe sociale

p04-02.png

## 4.2.2 Effets de l'âge et du sexe

Ni l'âge ni le genre n'ont eu d'effet statistiquement significatif sur l'antériorisation globale de GOOSE, bien que les femmes de Town aient présenté des valeurs F2 légèrement plus élevées et une plus grande variabilité, suggérant une exposition plus grande aux normes de prestige.

## 4.3 Discussion

Ces résultats confirment que la classe sociale et le lieu de résidence sont les prédicteurs sociophonétiques les plus forts, façonnant à la fois la rétroflexion et l'avancement des voyelles. Mohadin conserve des normes de langage conservatrices, en particulier chez les femmes, tandis que les locuteurs de Town, en particulier les jeunes femmes, adoptent des caractéristiques plus standard de type SAE. Les schémas de genre sont, cependant, parfois inversés par rapport aux tendances sociolinguistiques typiques : les hommes de Mohadin sont en tête dans l'adoption d'une parole moins rétroflexée, probablement en raison d'un contact externe plus important, tandis que les femmes maintiennent des caractéristiques spécifiques à la communauté. Les effets d'âge sont les plus visibles pour /t/, où les locuteurs plus jeunes mènent le changement phonétique.

Les résultats s'alignent sur les principes laboviens du changement linguistique, mais mettent également en lumière les dynamiques uniques d'un contexte post-apartheid multilingue, où la mobilité et l'exposition à des environnements linguistiques divers accélèrent le changement dans certains groupes tout en renforçant le conservatisme dans d'autres.

## 5 Conclusion

Cette étude a examiné la variation linguistique chez les locuteurs d'anglais indien sud-africain (SAIE) à Potchefstroom et Mohadin, en se concentrant sur la rétroflexion à travers le délai d'établissement du voisement (VOT) et l'antériorisation de GOOSE à travers des valeurs F2 normalisées. Les résultats révèlent que la classe sociale, le genre et l'âge influencent de manière significative ces caractéristiques phonétiques. Les locuteurs de la ville, en particulier les jeunes femmes, ont démontré des VOT plus longs et une antériorisation de GOOSE plus importante, indiquant un déplacement vers les normes de prestige ou d'anglais sud-africain standard. En revanche, les locuteurs mohadins, en particulier les femmes plus âgées, ont conservé des VOTs plus courts et des prononciations plus conservatrices et rétroflexées. Les hommes de Mohadin ont montré peu de résistance au changement phonétique, avec des VOT plus longs et une rétroflexion réduite, probablement en raison d'une interaction sociale externe accrue et d'une mobilité accrue. La classe sociale est apparue comme un puissant prédicteur du changement linguistique, les résidents de Potchefstroom adoptant des caractéristiques plus alignées sur des modèles de parole socialement mobiles et intégrés. Les résultats ont confirmé la plupart des hypothèses, montrant que la mobilité inter-ethnolinguistique accélère le changement linguistique, que les jeunes locuteurs mènent l'adoption de variantes innovantes et que les femmes dirigent généralement l'antériorisation des voyelles. Cependant, l'inversion de certains modèles de genre attendus pour la rétroflexion remet en question les hypothèses sociolinguistiques conventionnelles, mettant en évidence la dynamique culturelle et sociale unique de cette communauté.

Cette recherche contribue à la compréhension du changement linguistique en Afrique du Sud post-apartheid en documentant une communauté peu étudiée et en démontrant comment l'identité, l'intégration sociale et le lieu interagissent pour façonner le comportement linguistique. Elle illustre également un équilibre où des caractéristiques phonétiques traditionnelles persistent dans certains groupes tandis que d'autres évoluent vers des normes de prestige sous l'influence de la mobilité sociale et des contacts linguistiques plus larges. Les études futures devraient affiner les analyses liées à l'âge grâce à des cohortes générationnelles plus restreintes, appliquer des modèles statistiques avancés pour évaluer les valeurs aberrantes, et étendre les investigations à d'autres communautés d'anglais indien sud-africain pour tester la généralisabilité. Les résultats soulignent l'importance d'explorer des communautés plus petites, socialement stratifiées, afin de construire une compréhension nuancée de la variation et du changement sociolinguistiques dans des contextes multilingues.

## 6 Limites

Cette étude contribue aux Humanités Numériques (DH) en appliquant des méthodes sociophonétiques computationnelles, y compris l'analyse acoustique basée sur PRAAT, la modélisation statistique dans R, et la suite de normalisation Watt–Fabricius, pour documenter la variation dans une communauté de parole peu étudiée. Cependant, plusieurs limitations subsistent.

Premièrement, l'échantillon relativement petit et localisé limite la généralisabilité des résultats, ce qui contraste avec l'accent mis par DH sur la construction de jeux de données linguistiques partageables à grande échelle. Les travaux futurs devraient élargir le pool de participants à différentes communautés de l'anglais indien sud-africain (SAIE) afin d'améliorer la valeur comparative et archivistique.

Deuxièmement, bien que cette étude intègre des méthodes acoustiques et statistiques compatibles avec les pratiques des humanités numériques, son accent mis sur seulement deux variables phonétiques (la rétroflexion et l'antériorisation de GOOSE) limite l'ampleur de la compréhension sociophonétique. L’incorporation de caractéristiques supplémentaires, telles que l’intonation et les fusions de voyelles, et l’inclusion de données multimodales renforceraient son utilité pour les corpus linguistiques basés sur les DH et les analyses comparatives intercommunautaires.

Enfin, la conception transversale limite la capacité à suivre l'évolution de la langue au fil du temps, ce qui est important pour les objectifs des DH de créer des enregistrements dynamiques et temporels de la variation linguistique. La recherche longitudinale et multigénérationnelle permettrait une intégration plus robuste des données historiques et en temps réel, contribuant ainsi à des ressources de DH durables et réutilisables qui archivent les voix marginalisées en Afrique du Sud post-apartheid.

## Références

S. Antony and I. Tramboo. 2023. Digital metamorphosis: Unraveling the evolution of global language in the technological culture. International Journal of English Language and Literature Studies. Accessed 18 Feb. 2025.

J. Arifin and I. Dewi. 2023. Lexicogrammatical analysis on african-american vernacular english spoken by african-american youtubers. In E3S Web of Conferences. Accessed 18 Feb. 2025.

Joseph Lo Bianco, Professor Emeritus Terrence G. Wiley, Claire J. Kramsch, A. Pakir, and L. Makalela. 2025. Language and institutional identity in the post-apartheid south african higher education: perspectives on policy and practice. African Identities.

Richard Bourhis. 1977. Giles, H., Bourhis, R.Y.

Taylor, D.M. (1977). Towards a theory of language in ethnic group relations. In H. Giles (Ed.). Language, Ethnicity and Intergroup Relations. (pp. 307-348). London, UK: Academic Press.

M. Delacre, D. Lakens, and C. Leys. 2017. Why psychologists should use welch's t-test instead of student's t-test. International Review of Social Psychology, 30(1):1–12. Accessed 18 Feb. 2025.

Penelope Eckert. 1998. New generalizations and explanations in language and gender research. Language in Society, 28:185–201.

J. Fishman. 1999. Handbook of Language & Ethnic Identity. Cambridge University Press, Cambridge.

C. Fought. 2003. Phonology of chicano english. In Studies in Language and Linguistics. Accessed 18 Feb. 2025.

Anthea Fraser Gupta. 1994. The Step-tongue: Children's English in Singapore. Multilingual Matters, Clevedon, England.

Kira Hall and Mary Bucholtz, editors. 1995. Gender Articulated: Language and the Socially Constructed Self, 1st edition. Routledge, New York. First published 1995, eBook published 12 November 2012.

T. Hothorn, K. Hornik, and A. Zeileis. 2006. Unbiased recursive partitioning: A conditional inference framework. Journal of Computational and Graphical Statistics, 15(3):651–674.

Raevin Jimenez. 2023. Language and ethnicity in colonized south africa. The Journal of African History, 64:306 – 307.

W. Labov. 2001. Principles of Linguistic Change: Social Factors. Wiley-Blackwell, Malden, MA & Oxford.

William Labov. 1963. The social motivation of a sound change. Word, 19:273–309.

William Labov. 1972. Sociolinguistic Patterns. University of Pennsylvania Press, Philadelphia.

William Labov. 1990. The intersection of sex and social class in the course of linguistic change. Language Variation and Change, 2:205–254. Printed in the U.S.A. © 1991 Cambridge University Press 0954-3945/91 $5.00 + .00.

Michel Lafon and Ndlovu Mongezi. 2019. Zulu vowel variation and its implications for lexicography and language change. In Proceedings of the Digital Humanities Association of Southern Africa (DHASA) Conference, pages 19–65, Pretoria, South Africa. DHASA.

Kholofelo Mahlangu and Sipho Dlamini. 2019. Building a sepedi-english code-switched corpus: Insights into multilingualism and language contact. In Proceedings of the Digital Humanities Association of Southern Africa (DHASA) Conference, pages 31–70, Pretoria, South Africa. DHASA.

Rajend Mesthrie. 2010. Socio-phonetics and social change: Deracialisation of the goose vowel in south african english. World Englishes, 29(1):3–23.

Rajend Mesthrie. 2017. Class, gender, and substrate erasure in sociolinguistic change: A sociophonetic study of schwa in deracializing south african english. Language, 93:314–346.

J. O'Toole. 2018. Institutional storytelling and personal narratives: Reflecting on the 'value' of narrative inquiry. Irish Educational Studies, 37(2):175–189.

S. C. Rooy. 2009. Intelligibility and perceptions of english proficiency. World Englishes, 28:15–34.

S. A. Tagliamonte. 2012. Variationist sociolinguistics: Change, observation, interpretation.

Peter Trudgill. 1974. The Social Differentiation of English in Norwich. Cambridge University Press, Cambridge.

Dominic Watt and Anne Fabricius. 2003. Evaluation of a technique for improving the mapping of multiple speakers' vowel spaces in the f1∼f2 plane. Leeds Working Papers in Linguistics and Phonetics, 9:159–173.

## A Annexe

p07-01.png

Figure 1 : Arbre d'inférence conditionnelle pour VOT par voisement, accent, âge, genre et classe sociale

p07-02.png

Figure 2 : VOT par âge, genre et classe sociale pour /t/ (locuteurs âgés de 45 ans et plus)

p08-01.png

Figure 3: F2 normalisé pour GOOSE selon la classe sociale, l'âge et le sexe
