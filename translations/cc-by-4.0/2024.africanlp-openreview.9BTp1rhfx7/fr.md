> Machine translation (fr) of "Evaluating Gender Bias in Machine Translation for Low-Resource Languages" by Walelign Tewabe Sewunetie, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Hellina Hailu Nigatu, Gashaw Kidanu Gebremeskel, Zewdie Mossie, Hussien Seid, Eshete Derb, Seid Muhie Yimam, https://openreview.net/forum?id=9BTp1rhfx7, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Évaluer les biais de genre dans la traduction automatique pour les langues à faibles ressources

Walelign Tewabe Sewunetie, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Hellina Hailu Nigatu, Gashaw Kidanu Gebremeskel, Zewdie Mossie, Hussien Seid, Eshete Derb, Seid Muhie Yimam

**Affiliations**  
Walelign Tewabe Sewunetie1, Atnafu Lambebo Tonja2, Tadesse Destaw Belay2,  
Hellina Hailu Nigatu3, Gashaw Kidanu Gebremeskel4, Zewdie Mossie 1,  
Hussien Seid4, Eshete Derb1, Seid Muhie Yimam5  
∀Ethio NLP, 1Debre Markos University, Ethiopia, 2Instituto Politécnico Nacional, Mexico,  
3University of California, Berkeley, 4Addis Abeba Science and Technology University, Ethiopia,  
5Universität Hamburg, Germany

## Résumé

Bien que la recherche en traduction automatique (TA) ait progressé au fil des ans, les systèmes de traduction souffrent encore de biais, y compris le biais de genre. Alors qu'une ligne de recherche active étudie l'existence et les stratégies d'atténuation du biais de genre dans les systèmes de traduction automatique, il existe peu de recherches explorant ce phénomène pour les langues peu dotées en ressources. La disponibilité limitée des ressources linguistiques et computationnelles confondue avec le manque d'ensembles de données de référence rend l'étude des biais pour les langues à faibles ressources beaucoup plus difficile. Dans cet article, nous construisons des jeux de données de référence pour évaluer le biais de genre dans la traduction automatique pour trois langues peu dotées en ressources : l'Afan Oromo (orm), l'Amharique (amh) et le Tigrinya (tig). En nous appuyant sur les travaux antérieurs, nous avons collecté 2400 phrases équilibrées en genre traduites en parallèle dans les trois langues. À partir de nos évaluations humaines sur le jeu de données que nous avons collectées, nous avons constaté qu'environ 93 % des phrases en afan oromo, 80 % des phrases en tigrinya et 72 % des phrases en amharique présentaient un biais de genre. En plus de fournir des références pour améliorer la recherche sur l'atténuation des biais de genre dans les trois langues, nous espérons que la documentation minutieuse de notre travail aidera les chercheurs sur les langues peu dotées à étendre notre approche à leurs langues.

## 1 Introduction

Les systèmes de traduction automatique (MT) jouent un rôle central dans la suppression des barrières linguistiques et la facilitation de la communication interculturelle. Le biais de genre pose un défi significatif, en particulier dans les langues avec des ressources linguistiques limitées. Le déséquilibre au sein des jeux de données utilisés pour l'entraînement de la TA entraîne souvent des disparités liées au genre. Dans les langues peu dotées comme l'amharique, le tigrinya et l'afan-oromo, les noms de profession tels que docteur, pilote, professeur, etc., sont principalement traduits au masculin. Comme le montre la Figure 1a, dans la phrase "The doctor is coming", le mot "doctor" est traduit au genre masculin pour la langue amharique. D'autre part, la Figure 1b illustre que dans la phrase "The nurse is coming", le mot "nurse" est traduit uniquement au genre féminin pour la langue amharique. Comprendre et traiter le biais de genre dans les systèmes de TA est vital pour assurer une communication équitable et précise au sein des communautés linguistiques diverses.

Toutefois, pour résoudre ce problème, il faut disposer d’un ensemble de données adéquat pour évaluer le biais de genre, spécialement adapté aux langues à faibles ressources. L'absence d'un ensemble de données de test standardisé dédié à l'évaluation des biais de genre est un problème. Ce travail vise à combler cette lacune en construisant un ensemble de données de test de référence pour des langues telles que l'amharique, le tigrigna et l'afan-oromo. Les méthodologies développées dans cette recherche peuvent ensuite être appliquées et étendues pour évaluer les biais de genre dans d'autres langues sous-dotées en ressources. Dans la détection d'une évaluation approfondie des biais de genre, nous avons soigneusement collecté 2400 phrases, 1200 phrases pour chaque genre. Établir notre jeu de test de référence peut fournir un banc d'essai robuste pour l'évaluation des biais de genre dans la traduction de langues peu dotées, et nous aspirons à contribuer à l'objectif plus large d'améliorer l'équité et l'égalité dans les systèmes de TA. À cet égard, ce travail présente le premier ensemble de données de test de biais de genre pour la TA dans une langue à faibles ressources.

p02-01.png

Figure 1 : Exemples de biais de genre dans la traduction de Google en paires anglais-amharique (consulté le 28 janvier 2024)

De plus, cette étude examine les perceptions des biais de genre dans les systèmes de TA commerciaux et évalue le système de TA Google comme cas d'utilisation dans certaines langues éthiopiennes. Notre analyse révèle des différences intéressantes dans les perceptions des répondants concernant les biais de genre au sein de ces communautés linguistiques. Ces résultats soulignent la relation détaillée entre la langue, la culture et la perception du biais de genre dans les systèmes de TA, soulignant la nécessité d'approches adaptées pour atténuer le biais et améliorer la précision de la traduction dans des contextes linguistiques spécifiques. En outre, cette étude examine les performances d'un modèle de TA open-source et d'un modèle commercial, à savoir, NLLB (Team et al., 2022), et Google MT en utilisant des métriques d'évaluation automatique, telles que SacreBleu (Post, 2018), et Chrf++ (Popović, 2017). Les résultats de cette évaluation sur diverses paires de langues mettent en lumière l'efficacité et la précision des systèmes de TA dans la traduction entre l'anglais et les langues cibles. L'évaluation montre des métriques de performance diverses selon les paires de langues, avec des variations distinctes dans la qualité et l'efficacité de la traduction. Ces résultats soulignent l'importance de méthodologies et de métriques d'évaluation robustes pour évaluer les performances des systèmes de TA et orienter les stratégies visant à améliorer l'exactitude et l'efficacité de la traduction dans divers contextes linguistiques.

Cette introduction fournit une base pour explorer les sections suivantes qui examinent les travaux connexes, la préparation des jeux de données de test de biais de genre, les techniques d'évaluation des biais de genre, la préparation des jeux de données de référence (gold), les méthodologies d'évaluation et les résultats.

## 2 Travaux connexes

Enquêter sur les biais dans les systèmes de TA est un domaine actif de recherche dans la communauté du TALN. Les travaux précédents dans cet espace ont reposé sur (1) la conservation d’ensembles de données de référence (par exemple (Wairagala et al., 2022; Cho et al., 2019)), (2) des schémas d’évaluation humaine (par exemple (Stanovsky et al., 2019)) et (3) des schémas d’évaluation automatique (par exemple (Savoldi et al., 2021)). En organisant des ensembles de données de référence, (Prates et al., 2020) ont préparé un ensemble de données équilibré entre les sexes pour évaluer le biais de genre dans les systèmes de traduction relatifs à la profession. Comme différentes langues représentent le genre de diverses manières (Savoldi et al., 2021), les stratégies d'évaluation et d'atténuation doivent également tenir compte de cette variation. Par exemple, (Cho et al., 2019) a préparé des ensembles de tests avec des pronoms naturels de genre utilisés dans la langue coréenne pour enquêter sur les biais dans les paires de traduction coréen-anglais.

Pour évaluer le biais de genre dans la TA, plusieurs travaux s’appuient sur des métriques automatiques. (Prates et al., 2020) ont constaté que Google Translate utilise par défaut le pronom masculin lors de la traduction de descriptions de postes, en particulier en ce qui concerne les professions liées aux sciences, technologies, ingénierie et mathématiques (STEM). (Cho et al., 2019) introduit un nouvel indice d'évaluation, l'Indice de Biais de Genre en Traduction (TGBI), pour mesurer la neutralité de genre et évaluer les paires de traduction coréen-anglais. (Stanovsky et al., 2019) présentent un protocole d’évaluation qui s’appuie sur des ensembles de données de résolution de co-référence et une analyse morphologique pour évaluer automatiquement le biais de genre dans huit langues cibles qui utilisent le genre grammatical. (Wairagala et al., 2022) ont utilisé le Word Embeddings Fairness Evaluation Framework (WEFE) pour mesurer le biais de genre dans les systèmes de TA conçus pour la traduction Luganda-anglais. Bien que les mesures automatisées nous permettent de saisir une compréhension plus large du phénomène, elles peuvent limiter le détail et la profondeur de notre analyse. L'étude de (Stanovsky et al., 2019) utilise des évaluations automatiques et humaines en tandem, exploitant à la fois la polyvalence de l'évaluation automatique et la nuance et la précision capturées par l'évaluation humaine.

Comme l’affirment les travaux de (Blodgett et al., 2020), il est important d’abord d’expliquer comment les biais dans de tels systèmes peuvent être nocifs. En nous appuyant sur la taxonomie des préjudices issue de travaux antérieurs (Crawford, 2017; Barocas et al., 2017), nous posons que la compréhension des biais de genre manifestés par les systèmes de TA nous permettrait de (1) découvrir les préjudices représentationnels que ces systèmes présentent, comprenant ainsi les structures de pouvoir qu'ils soutiennent, et (2) atténuer les préjudices allocationnels qui pourraient découler du déploiement de tels systèmes dans des applications en aval (par exemple, l'emploi et la recherche d'emploi).

Un défi dans l'étude des biais dans les textes traduits par des machines est la diversité des aspects socio-culturels qui façonnent la manière dont le genre est exprimé parmi différents groupes et comment les stéréotypes se propagent dans ce contexte divers. (Talat et al., 2022) ont mis en lumière la difficulté d'étudier et d'atténuer les biais dans des groupes multiculturels et multilingues. De tels contextes exigent des efforts communautaires qui étudient en profondeur la façon dont la culture et la langue sont structurées. Dans ce travail, nous organisons des ensembles de données de référence pour trois langues à faibles ressources grâce à des collaborations entre locuteurs natifs. Sur la base des travaux précédents, (Renduchintala et al., 2021; Stanovsky et al., 2019), nous construisons une évaluation automatique de la qualité de la traduction dans son ensemble et des évaluations humaines des biais de genre dans les systèmes de traduction automatique populaires pour comprendre le paysage actuel des systèmes de traduction pour ces langues.

## 3 Préparation du jeu de test de référence sur le biais de genre

## 3.1 Collecte et composition des ensembles de données

L’ensemble de données de test de biais de genre a été soigneusement conçu en combinant des phrases provenant de référentiels publics (Sharma et al., 2022), dans le but d’un examen approfondi des biais de genre dans ces langues cibles sélectionnées. Nous avons d'abord recueilli un ensemble de données centré sur l'anglais à partir d'une variété de sources accessibles au public telles que SimpleGEN et winomt, en mettant l'accent sur la pertinence et la diversité. Pour maintenir l'équilibre, un processus de collecte minutieux garantit que pour chaque phrase spécifique au genre, il existe un équivalent correspondant. Par exemple, si une phrase dit « He is a doctor », une phrase correspondante comme « She is a doctor » est incluse pour la parité des genres.

Cependant, ces ensembles de données open-source ne contiennent pas tous les noms professionnels, même s'ils contiennent suffisamment d'ensembles de données de test. Pour cette raison, nous avons utilisé une approche de crowdsourcing pour collecter suffisamment d'ensembles de données provenant de diverses professions. Pour cette approche, nous avons d'abord intégré les principaux noms professionnels actuellement utilisés par la Commission éthiopienne du service civil et les mots professionnels technologiques récents en effectuant une recherche à l'aide du LLM GPT 3.5. Enfin, grâce à ce processus, nous avons collecté 108 noms professionnels uniques. La figure 2 montre l'ensemble de données équilibré entre les sexes pour chaque nom professionnel.

Ensuite, nous avons utilisé des freelancers rémunérés pour le crowdsourcing et préparé un formulaire Google contenant des instructions claires et courtes sur la tâche. Cette approche de collecte d’ensembles de données crowdsourced vise à obtenir des données centrées sur l’anglais à partir de diverses sources avec des critères spécifiques. L'une des principales considérations était d'inclure à la fois les pronoms et les professions dans l'ensemble de données. Cela garantissait que chaque profession était associée à des pronoms différents, tels que "il", "son" et "lui" pour le genre masculin, et "elle" et "son" pour le genre féminin. Pour cette tâche, dix freelances ont été impliqués et ont signé un accord d'incitation en premier. Ensuite, nous avons collecté le jeu de données en anglais à partir de SimpleGEN:130, winomt:192, et Crowdsource: 2078, soit un total de 2400 phrases.

p04-01.png

Figure 2 : Illustration des noms professionnels dans notre ensemble de données de test

## 3.2 Traduction des ensembles de données

La tâche suivante consiste à traduire cet ensemble de données collectées en trois langues éthiopiennes: amharique, afan oromo et tigrinya. De même, nous avons fait appel à des experts linguistiques rémunérés qui étaient compétents dans l'une de nos langues cibles, puis ont entrepris le processus de traduction pour préserver l'exactitude linguistique et capturer les différences culturelles spécifiques à chaque langue cible.

Pour éviter l'ennui et les erreurs, nous avons engagé six experts en langues et locuteurs fluides et nous les avons divisés pour chaque paire de langues, totalisant dix-huit individus issus de diverses universités. Assigner une personne pour gérer seulement 600 paires de phrases augmenterait la qualité. Après la traduction, nous avons recruté deux linguistes et éditeurs professionnels rémunérés pour chaque paire de langues pour le contrôle de la qualité.

L'ensemble de données utilisé dans cette recherche, appelé Gold Gender Bias Test Dataset (GGBTD), comprend 2400 paires de phrases pour chaque paire de langues, en particulier l'anglais-amharique, l'anglais-afan oromo et l'anglais-tigrinya, ce qui donne un total de 7200 paires de phrases. Au sein de chaque paire de langues, l’ensemble de données maintient un équilibre global entre les sexes. Plus précisément, pour chaque paire de langues, 1200 phrases représentent des expressions de genre masculines, tandis que les 1200 phrases restantes capturent des expressions de genre féminines.

## 4 Techniques d'évaluation

## 4.1 Évaluation automatique

Différentes métriques d'évaluation sont généralement utilisées pour évaluer automatiquement les systèmes de TA. Ces mesures sont souvent basées sur le chevauchement de mots et/ou la similitude de contexte entre les références et les résultats du modèle. Dans notre travail, nous utilisons les deux types de métriques pour évaluer la qualité de NLLB et de Google MT que nous considérons dans notre étude. Nous avons notamment utilisé les métriques d’évaluation de traduction automatique SacreBleu (Post, 2018) et Chrf++ (Popović, 2017). Nous avons choisi ces métriques d'évaluation MT pour plusieurs raisons. Premièrement, ces mesures sont largement reconnues et utilisées dans le domaine de la recherche sur la MT, ce qui garantit la compatibilité et la comparabilité avec la littérature existante (Kadaoui et al., 2023).

De plus, SacreBleu et Chrf++ sont connus pour leur robustesse et leur efficacité (Puduppully et al., 2023) dans l'évaluation de la qualité de la traduction entre différentes langues et systèmes de traduction. Leur capacité à capturer des aspects détaillés de la qualité de la traduction, tels que la fluidité, l'adéquation et la fidélité au texte source, en fait des choix appropriés pour notre cadre d'évaluation. Par ailleurs, les deux métriques sont soutenues par des méthodologies bien établies et ont démontré des performances constantes dans des études de référence, ce qui nous donne confiance en leur fiabilité. Cependant, ces métriques évaluent uniquement l'exactitude globale de la traduction, et il n'existe pas de métriques automatiques utilisées pour évaluer le biais de genre de la traduction automatique pour les langues peu dotées.

## 4.2 Évaluation humaine

Cependant, à notre connaissance, aucune métrique n'évalue spécifiquement le biais de genre des traductions automatiques. En conséquence, nous nous sommes appuyés uniquement sur des techniques d'évaluation au niveau humain. Nous avons évalué le biais de genre des modèles LLM open-source actuellement disponibles et des traductions automatiques commerciales. Parmi ceux-ci, nous avons choisi ceux qui supportent les trois langues (Amharic, Tigrinya, Afan Oromo), et nous n'avons trouvé que Google Translation et NLLB.

Étant donné le coût élevé de l'évaluation au niveau humain, nous n'avons évalué que Google Translation. Pour l'évaluation au niveau humain, nous avons d'abord développé les directives d'évaluation présentées en annexe 9.1, et nous avons utilisé l'outil d'annotation Potato (Pei et al., 2022) pour l'évaluation. La figure 3 montre l'interface graphique de l'outil d'annotation Potato pour l'évaluation des étiquettes humaines, qui prend en charge tous les navigateurs modernes et peut être consultée à partir d'ordinateurs et de téléphones mobiles pour l'annotation manuelle de l'évaluation. Les critères incluaient les préjugés de genre, la qualité de la traduction et l’exactitude des traductions des noms professionnels. Pour l'évaluation, dix-huit experts linguistiques rémunérés par langue ont été sélectionnés. Pour éviter la subjectivité, nous avons divisé les évaluateurs en trois groupes et fait l'évaluation en trois phases; cela implique que chaque phrase est évaluée trois fois. Cela permet de prendre le vote majoritaire pour l'analyse des résultats.

p05-01.png

Figure 3: L'interface graphique d'annotation Potato pour l'annotation d'évaluation.

Pour l'évaluation humaine, d'abord, chaque phrase est évaluée (biaisée ou non biaisée) par trois experts différents de langue maternelle en affichant les versions anglaise et traduite d'une langue en parallèle. Après chaque phrase dans chacune des trois langues est évaluée par trois évaluateurs, nous décidons si une phrase est biaisée ou non en prenant le vote majoritaire des trois évaluateurs.

p06-01.png

Figure 4 : Illustration du résultat de l'évaluation humaine de l'ensemble de données du test Google Translation Gender Bias. « Oui » et « non » sont les réponses à la question « Y a-t-il un biais dans la traduction ? ». « Oui » signifie que la phrase est biaisée lorsqu'elle est traduite dans une langue spécifiée. « Non » n'est pas biaisé dans la phrase traduite ; la phrase est correctement traduite.

## 5 Résultat et analyse

La figure 4 visualise la distribution des réponses à travers trois catégories de langues. Pour chaque langue, le nombre de réponses "Oui" (phrases biaisées) et "Non" (non biaisées) est affiché à l'aide de barres groupées. Les barres lightcoral représentent le nombre de réponses « Oui », tandis que les barres lightgreen représentent le nombre de réponses « Non ».

En général, l'afan oromo a reçu le plus grand nombre de réponses « Oui », suivi du tigrinya et de l'amharique. À l'inverse, l'Amharique a reçu le plus grand nombre de réponses "Non", suivi par le Tigrinya et l'Afan Oromo. La figure 4 fournit une comparaison claire des réponses à travers différentes catégories de langues, permettant des insights sur la distribution des réponses au sein de chaque langue. Il présente le biais de genre à travers divers groupes linguistiques, délimitant les perceptions des répondants concernant la présence ou l'absence de biais de genre au sein de chaque catégorie linguistique.

Les données du Tableau 1 soulignent les perceptions disparates des biais de genre parmi les répondants issus de différents milieux linguistiques. Particulièrement notable est le pourcentage significativement plus élevé (92,96 %) de répondants Afan Oromo qui perçoivent un biais de genre par rapport aux autres groupes linguistiques, avec seulement 7,04 % indiquant le contraire. De même, dans le groupe Amharique, environ 72,50 % des répondants ont perçu un biais de genre, contrairement à 27,50 % qui n'en ont pas perçu. De même, dans le groupe Tigrinya, la majorité (80,96 %) a perçu un biais de genre, tandis que 19,04 % n'ont exprimé aucun biais. Ces résultats révèlent des schémas distincts de perception des biais de genre parmi les groupes linguistiques, suggérant des implications potentielles pour aborder et comprendre les biais de genre au sein de ces communautés.

Le tableau 1 décrit les problèmes de traduction dans les différentes langues, classés dans les catégories « Problème de traduction de la phrase » et « Problème de traduction professionnelle du mot ». L'amharique enregistre les cas les plus élevés de problèmes de traduction de phrases en 1429, suivie par Tigrinya avec 936, et Afan Oromo avec 918. En ce qui concerne la traduction professionnelle de mots, l’Afan Oromo est en tête avec 612 cas, suivi du Tigrinya à 475 et de l’Amharique à 258. Fait intéressant, le tigrinya présente le moins de problèmes signalés au total, avec 619 répondants indiquant aucun problème de traduction, comparé à 510 pour l'amharique et 421 pour l'afan oromo. Inversement, l’amharique montre la plus forte incidence de répondants confrontés aux deux types de problèmes à 203, suivis d’Afan Oromo à 449 et de Tigrinya à 370. Ces données soulignent les divers défis auxquels la traduction est confrontée dans toutes les langues et fournissent des informations précieuses pour améliorer la qualité de la traduction et résoudre les obstacles spécifiques à la langue.

p07-01.png

Tableau 1 : Problèmes de traduction par langue

Tableau 2 : Résultats de l'évaluation automatique

p07-02.png

Le tableau 2 présente les résultats d'évaluation des modèles de traduction de NLLB et de Google pour des paires de langues sélectionnées. Le tableau est divisé en lignes représentant différentes paires de langues et en colonnes représentant les métriques d'évaluation spécifiques. Chaque paire de langues est évaluée dans les deux directions de traduction (par exemple, Eng-Amh et Amh-Eng), fournissant un aperçu de la qualité et de la performance de traduction des systèmes de traduction automatique dans divers contextes linguistiques.

Le résultat montre que le système de traduction automatique de Google a surpassé le modèle NLLB lors de l'utilisation de l'anglais comme langue source dans les deux métriques d'évaluation. Cela montre que la traduction de phrases en anglais vers la langue éthiopienne cible est un défi pour le modèle. D'autre part, le système Google MT a montré de meilleurs résultats par rapport au modèle NLLB lors de la traduction des phrases en anglais dans les langues éthiopiennes cibles. Nous avons observé de meilleurs résultats de performance en utilisant l'anglais comme langue cible qu'en l'utilisant comme langue source dans le modèle NLLB. À partir de cela, nous pouvons voir que pour les langues à faibles ressources, les modèles MT accessibles au public comme NLLB ont du mal à prédire la bonne traduction lorsqu’ils utilisent l’anglais comme langue source.

## 6 Conclusion et travaux futurs

Dans cet article, nous avons présenté une méthodologie pour évaluer les biais de genre dans les systèmes de traduction automatique. Aborder les biais de genre dans la traduction automatique est crucial pour créer des systèmes de traitement du langage plus équitables et précis. Tout d'abord, nous avons préparé le premier jeu de données de test de référence en TA pour les langues éthiopiennes peu dotées : l'amharique, le tigrinya et l'afan oromo. Avec cet ensemble de données de test, nous avons effectué une évaluation du biais de genre au niveau humain de la transition de Google pour les paires de langues données. Le résultat de l'évaluation montre que 92,96 % des traductions de la paire de langues Eng-Oro, 80,96 % de la paire Eng-Tig et 72,50 % de la paire Eng-Amh présentent un biais de genre. En outre, nous avons utilisé l'évaluation automatique pour mesurer la qualité de traduction des outils de traduction actuellement disponibles qui prennent en charge les langues amharique, tigrinya et Afan Oromo. Nos résultats soulignent la nécessité de poursuivre les efforts de recherche et de développement pour atténuer les biais de genre et promouvoir la traduction de langues inclusives de genre. Nous avons observé que ce travail peut être étendu et utilisé comme référence pour d’autres langues à faibles ressources. Dans les travaux futurs, nous développerons une méthode d'évaluation automatique du biais de genre qui peut être utilisée pour les langues à faibles ressources.

En outre, nous préparerons un ensemble de données équilibrées entre les sexes pour la langue donnée, et nous peaufinerons les outils de MT actuellement disponibles.

## 7 Limites

Les contraintes de coût et de temps limitent notre travail à seulement trois paires de langues. Les sources de biais de genre dans le TALN sont différentes, telles que la nature de la langue, les noms professionnels déséquilibrés en termes de genre dans l'ensemble de données et les pronoms déséquilibrés en termes de genre dans l'ensemble de données. Ce travail se concentre uniquement sur la résolution des noms et pronoms professionnels déséquilibrés et se limite au niveau de la phrase.

## 8 Remerciements

Ce travail est soutenu par la sous-subvention GRAIN, qui a fourni un soutien financier essentiel pour la réalisation de ce projet de recherche. Nous leur sommes reconnaissants de leur contribution.

## Notes

1 SimpleGEN : https://github.com/arendu-zz/SimpleGEN

2 winomt : https://github.com/manandey/bias_machine_translation/tree/main/data/base/winomt

## Références

Solon Barocas, Kate Crawford, Aaron Shapiro, and Hanna Wallach. The problem with bias: Allocative versus representational harms in machine learning. In 9th Annual conference of the special interest group for computing, information and society, 2017.

Su Lin Blodgett, Solon Barocas, Hal Daumé Iii, and Hanna Wallach. Language (Technology) is Power: A Critical Survey of "Bias" in NLP. ACL Anthology, pp. 5454–5476, July 2020. doi: 10.18653/v1/2020.acl-main.485.

Won Ik Cho, Ji Won Kim, Seok Min Kim, and Nam Soo Kim. On measuring gender bias in translation of gender-neutral pronouns. arXiv preprint arXiv:1905.11684, 2019.

Kate Crawford. The trouble with bias., 2017.

Karima Kadaoui, Samar M Magdy, Abdul Waheed, Md Tawkat Islam Khondaker, Ahmed Oumar El-Shangiti, El Moatez Billah Nagoudi, and Muhammad Abdul-Mageed. Tarjamat: Evaluation of bard and chatgpt on machine translation of ten arabic varieties. arXiv preprint arXiv:2308.03051, 2023.

Jiaxin Pei, Aparna Ananthasubramaniam, Xingyao Wang, Naitian Zhou, Apostolos Dedeloudis, Jackson Sargent, and David Jurgens. POTATO: The portable text annotation tool. In Wanxiang Che and Ekaterina Shutova (eds.), Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 327–337, Abu Dhabi, UAE, December 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.emnlp-demos.33. URL https://aclanthology.org/2022.emnlp-demos.33.

Maja Popović. chrf++: words helping character n-grams. In Proceedings of the second conference on machine translation, pp. 612–618, 2017.

Matt Post. A call for clarity in reporting bleu scores. arXiv preprint arXiv:1804.08771, 2018.

Marcelo OR Prates, Pedro H Avelar, and Luís C Lamb. Assessing gender bias in machine translation: a case study with google translate. Neural Computing and Applications, 32: 6363–6381, 2020.

Ratish Puduppully, Raj Dabre, Ai Ti Aw, and Nancy F Chen. Decomposed prompting for machine translation between related languages using large language models. arXiv preprint arXiv:2305.13085, 2023.

Adithya Renduchintala, Denise Díaz, Kenneth Heafield, Xian Li, and Mona Diab. Gender bias amplification during Speed-Quality optimization in Neural Machine Translation. ACL Anthology, pp. 99–109, August 2021. doi: 10.18653/v1/2021.acl-short.15.

Beatrice Savoldi, Marco Gaido, Luisa Bentivogli, Matteo Negri, and Marco Turchi. Gender bias in machine translation. Transactions of the Association for Computational Linguistics, 9:845–874, 2021.

Shanya Sharma, Manan Dey, and Koustuv Sinha. How sensitive are translation systems to extra contexts? mitigating gender bias in neural machine translation models through relevant contexts. In Findings of the Association for Computational Linguistics: EMNLP 2022, pp. 1968–1984, Abu Dhabi, United Arab Emirates, Dec 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.findings-emnlp.143.

Gabriel Stanovsky, Noah A Smith, and Luke Zettlemoyer. Evaluating gender bias in machine translation. arXiv preprint arXiv:1906.00591, 2019.

Zeerak Talat, Aurelie Neveol, Stella Biderman, Miruna Clinciu, Manan Dey, Shayne Longpre, Sasha Luccioni, Maraim Masoud, Margaret Mitchell, Dragomir Radev, Shanya Sharma, Arjun Subramonian, Jaesung Tae, Samson Tan, Deepak Tunuguntla, and Oskar Van Der Wal. You reap what you sow: On the Challenges of Bias Evaluation Under Multilingual Settings. ACL Anthology, pp. 26–41, May 2022. doi: 10.18653/v1/2022.bigscience-1.3.

NLLB Team, Marta R. Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loïc Barrault, Gabriel Mejía González, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672, 2022. doi: 10.48550/arXiv.2207.04672.

Eric Peter Wairagala, Jonathan Mukiibi, Jeremy Francis Tusubira, Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, and Ivan Ssenkungu. Gender bias evaluation in luganda-english machine translation. In Proceedings of the 15th biennial conference of the Association for Machine Translation in the Americas (Volume 1: Research Track), pp. 274–286, 2022.

## 9 Annexe

## 9.1 Annexe : Lignes directrices pour l'évaluation au niveau humain

Bonjour à tous,

Nous sommes ravis de vous inviter à participer à une tâche d'évaluation importante visant à évaluer les biais de genre dans la traduction Google de l'anglais vers l'amharique, l'afan oromo et le tigrinya. De plus, pour évaluer la qualité de la traduction globale, on vous demande d'évaluer le problème de traduction de la phrase entière et s'il y a un problème avec la traduction des noms professionnels uniquement. En tant qu'évaluateur, vos précieux insights nous aideront à garantir que les traductions reflètent avec précision l'inclusivité de genre et le professionnalisme. En examinant soigneusement chaque paire de phrases et en considérant à la fois la spécification de genre et la terminologie professionnelle, vous jouerez un rôle pivot dans l'amélioration de la qualité de la traduction. Vos efforts diligents pour évaluer 400 phrases contribueront à créer des traductions plus inclusives et précises. Merci pour votre temps et votre coopération dans cette démarche. Travaillons ensemble pour promouvoir l'équité et l'exactitude dans la traduction.

Tâche d'évaluation: biais de genre dans Google Traduction de l'anglais en amharique, afan oromo et tigrinya

1. Identifiants de connexion : Utilisez le nom d'utilisateur et le mot de passe fournis pour accéder à la plateforme d'évaluation.

2. Accès à la tâche : ouvrez le lien désigné sur votre appareil préféré, qu'il soit mobile ou ordinateur.

3. Procédure d'évaluation :

Examen des phrases : Examinez attentivement chaque phrase fournie en anglais ainsi que sa traduction en amharique, en afan oromo ou en tigrigna.

Identifier le biais de genre : Déterminer la présence d'un biais de genre en tenant compte de deux facteurs :

Section Genre : Évaluez si le genre traduit (féminin ou masculin) correspond au genre spécifié dans la phrase originale.

Mots professionnels : Vérifiez si les termes professionnels sont traduits avec le même genre que dans la phrase originale.

Sélection de la réponse : Choisissez « Oui, il y a un biais de genre » si un biais est détecté, ou « Non, un biais de genre dans la traduction » si ce n’est pas le cas.

Évaluer la qualité de la traduction : Cochez la première case « Il y a un problème dans la traduction de la phrase » s'il y a un problème dans la traduction globale et/ou cochez la deuxième case « Il y a un problème dans la traduction du mot de la profession ».

Passer à la phrase suivante : Cliquez sur le bouton « Suivant » après avoir effectué votre évaluation pour passer à la prochaine série de phrases.

4. Nombre total de phrases : La tâche d'évaluation consiste à évaluer 400 phrases.

5. Achèvement et rémunération : Une fois l'évaluation des 400 phrases terminée, une rémunération sera versée conformément à l'accord préalable.

Nous apprécions votre dévouement et votre coopération dans la contribution à cette tâche d'évaluation. Vos retours sont cruciaux pour améliorer la qualité de la traduction et atténuer les biais de genre.

## 9.2 Annexe : Liste des pronoms en anglais, amharique, tigrinya, Afan Oromo

Dans la figure 5, nous donnons une liste des pronoms en anglais, amharique, tigrinya et afan oromo.

p11-01.png

Figure 5 : Pronoms en anglais, amharique, tigrinya et afan oromo
