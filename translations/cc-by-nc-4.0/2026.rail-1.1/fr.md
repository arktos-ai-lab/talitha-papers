> Machine translation (fr) of "A Morpho-Syntactically Annotated Corpus of Ògè Folk Narratives with a Focus on Nominal Structure" by Priscilla Adenuga, https://aclanthology.org/2026.rail-1.1/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Un corpus morpho-syntaxiquement annoté de récits folkloriques Ògè avec un accent sur la structure nominale

Priscilla Adenuga

**Affiliations**  
Priscilla Lola Adenuga  
Independent Researcher  
Wiesbaden, Germany  


## Résumé

Cet article présente un corpus morpho-syntaxique annoté manuellement de l'Ògè, une langue indigène sous-dotée parlée au Nigeria. Le corpus se compose de dix récits folkloriques (environ 4 667 jetons) recueillis pour l'enquête sur la structure nominale. L'annotation est dirigée par des experts et comprend un étiquetage morpho-syntaxique au niveau du token ainsi qu'un cadre de classification structuré des syntagmes déterminants (DP) conçu pour saisir les configurations nominales spécifiques à la langue. Le schéma distingue entre les noms nus et les syntagmes nominaux modifiés, reflétant une propriété structurelle centrale de l'ògè : les formes nominales restent morphologiquement stables à travers les contextes, tandis que les modificateurs présentent une variation formelle et positionnelle contribuant à la référence, à la spécificité et à la proéminence discursive. La couche de classification DP encode à la fois des constructions nominales simples et complexes, permettant une analyse systématique de la structure interne des syntagmes. Conçu comme une ressource numérique réutilisable, le corpus prend en charge l'étiquetage morphosyntaxique, la détection des frontières des syntagmes nominaux et la modélisation de la structure nominale dans des contextes de TAL en langue peu dotée. Le jeu de données annoté sera mis à disposition du public via le dépôt SADiLaR. Ce travail démontre comment l'analyse linguistique descriptive peut informer la conception de l'annotation et fournit un cadre reproductible pour le développement de ressources structurées pour les langues africaines sous-dotées.

## Mots-clés

Ògè, TALN à faibles ressources, corpus annoté, structure nominale, langues africaines

## 1. Introduction

De nombreuses langues autochtones africaines restent gravement sous-dotées en ce qui concerne les données linguistiques et les outils informatiques accessibles au public (Joshi et al., 2020; Martin et al., 2022). L'absence de corpus structurés et annotés limite à la fois la recherche linguistique descriptive et le développement de systèmes de traitement automatique du langage naturel (NLP) pour ces langues. Le besoin de création de ressources informées linguistiquement a été largement reconnu comme essentiel pour combler cette lacune (Joshi et al., 2020; Martin et al., 2022).

L'Ògè, une langue indigène parlée au Nigeria et appartenant à la famille des langues Benue-Congo, illustre ces défis. Alors que des langues typologiquement apparentées comme le Yorùbá ont reçu une attention croissante dans la recherche basée sur les corpus et la recherche computationnelle, l'Ògè manque de ressources annotées accessibles numériquement. Le développement de ressources structurées pour l'Ògè est donc important non seulement à des fins de documentation, mais aussi pour élargir la couverture typologique et computationnelle des plus petites langues indigènes africaines dans le même espace linguistique. Malgré l'exhibition d'un système nominal riche impliquant des noms, des pronoms, des déterminants, des numéraux et des modificateurs, l'Ògè manque de corpus annotés qui peuvent soutenir une analyse linguistique systématique ou une modélisation computationnelle. Dans le discours narratif, les expressions nominales apparaissent à la fois comme des noms nus et comme des syntagmes nominaux modifiés, soulevant des questions importantes sur l'encodage structurel de la référence, de la spécificité et de la saillance discursive. Ces propriétés nécessitent des stratégies d'annotation qui sont sensibles à la structure interne de la langue plutôt qu'héritées directement de cadres de langues à ressources élevées. Cet article présente un corpus morpho-syntaxiquement annoté de dix récits folkloriques Ògè conçus pour capturer la structure nominale dans le discours naturel. Le corpus contient environ 4 667 tokens et est annoté manuellement avec des étiquettes de catégorie grammaticale au niveau du token et un cadre de classification structuré des syntagmes déterminants (DP). Une caractéristique centrale du schéma d'annotation est la distinction explicite entre les noms nus et les syntagmes nominaux modifiés, reflétant la stabilité morphologique des formes de nom et la variation structurelle des modificateurs. En intégrant l'analyse linguistique descriptive à une annotation structurée, cette ressource fournit une infrastructure fondamentale à la fois pour la recherche linguistique et pour les futures applications de TAL dans des contextes peu dotés. Plus largement, le travail contribue aux efforts en cours pour développer des ressources linguistiques de haute qualité, réutilisables et linguistiquement fondées pour les langues autochtones africaines.

## 2. Contexte linguistique sur Ògè

Ògè est une langue indigène parlée au Nigeria et appartient à la famille des langues Benue-Congo. Elle partage des propriétés typologiques, y compris l'ordre des mots SVO, avec des langues régionales mieux documentées au sein du même espace linguistique. Contrairement à ces langues, cependant, l'ògè manque de ressources annotées accessibles numériquement, soulignant la nécessité de développer des ressources structurées adaptées aux plus petites langues indigènes.

La présente étude se concentre spécifiquement sur le système nominal de Ògè, qui joue un rôle central dans l’encodage de la référence et le suivi des participants dans le discours narratif. Les expressions nominales en Ògè comprennent les noms, les pronoms, les déterminants, les numéraux et les modificateurs adjectivaux. Une propriété structurelle saillante de la langue est que les noms peuvent apparaître soit sous forme nue, soit au sein de syntagmes nominaux modifiés. De manière cruciale, la forme morphologique du nom demeure stable à travers ces contextes : les noms ne subissent pas de changement flexionnel manifeste lorsqu’ils apparaissent avec ou sans modificateurs. En revanche, les modificateurs nominaux présentent une variation formelle et positionnelle selon l'environnement syntaxique et sémantique. Les noms nus sont fréquemment attestés dans le discours narratif et sont pleinement interprétables dans le contexte. Les syntagmes nominaux modifiés introduisent des informations descriptives, quantitatives ou contrastives supplémentaires qui affinent l'interprétation. Bien que les modificateurs ne soient pas obligatoirement requis pour l'interprétation référentielle, leur distribution reflète des considérations de niveau discursif telles que la spécificité, l'emphase et la différenciation parmi les participants. Ces caractéristiques structurelles rendent le domaine nominal en Ògè particulièrement adapté à une annotation ciblée et à une investigation systématique basée sur des corpus.

## 3. Travaux connexes

Le développement de ressources linguistiques annotées a été largement reconnu comme un prérequis pour la recherche linguistique descriptive et le Traitement Automatique des Langues, en particulier pour les langues africaines indigènes et autres langues sous-dotées (Joshi et al., 2020; Martin et al., 2022). Plusieurs efforts se sont concentrés sur des approches participatives et linguistiquement informées pour le développement de ressources de langues africaines (Nekoto et al., 2020). Les travaux antérieurs ont souligné que les cadres d'annotation conçus pour les langues bien dotées ne capturent pas toujours adéquatement les propriétés structurelles des langues sous-dotées (Bird, 2009). Les grandes initiatives multilingues telles que Universal Dependencies fournissent une infrastructure interlinguistique précieuse, mais l’adaptation spécifique à la langue demeure essentielle (Zeman et al., 2020). Malgré ces efforts, les corpus disponibles pour les langues autochtones africaines restent limités en profondeur d'annotation, en particulier en ce qui concerne les distinctions nominales fines. Le présent travail contribue à ce domaine en offrant un corpus annoté nominalement focalisé de récits Ògè fondé sur une analyse linguistique descriptive.

## 4. Description du corpus

Le corpus est constitué de dix récits populaires Ògè recueillis dans le cadre de recherches descriptives à long terme sur la structure nominale. Les textes appartiennent au genre du folklore oral et reflètent les traditions narratives culturellement ancrées au sein de la communauté linguistique. Ils ont été transcrits à partir de la parole enregistrée et ensuite préparés pour l'annotation linguistique. Le présent corpus représente un sous-ensemble organisé et systématiquement annoté d’un ensemble plus large de données Ògè compilées au cours de plusieurs décennies de travail sur le terrain. La sélection de dix récits reflète un équilibre entre la qualité des données et la faisabilité de l'annotation, le corpus ayant été annoté manuellement en utilisant une approche dirigée par des experts. Les textes ont été sélectionnés en fonction de la qualité de la transcription, de l'exhaustivité et de la représentativité du discours narratif.

Le jeu de données annoté contient environ 4 667 tokens répartis sur dix récits, avec une moyenne d'environ 467 tokens par texte. Les récits varient en longueur et comprennent à la fois des passages descriptifs et des segments dialogiques, fournissant ainsi divers environnements de discours dans lesquels les expressions nominales se produisent. Les jetons nominaux (noms et pronoms) constituent une proportion substantielle du corpus, reflétant l'accent mis par le récit sur les participants et le suivi des références. Cette distribution fournit une base empirique riche pour examiner le contraste entre les noms nus et les syntagmes nominaux modifiés dans le discours naturel.

La transcription a suivi une représentation orthographique cohérente alignée sur les conventions descriptives établies pour Ògè. Une normalisation mineure a été effectuée pour assurer la cohérence intertextuelle dans les cas de variation orthographique. Aucune simplification structurelle ou modification artificielle des récits n'a été introduite. Bien que des exemples élicités aient été consultés lors de l'analyse linguistique pour clarifier les contrastes dans la modification nominale, le corpus annoté lui-même contient exclusivement des données narratives naturellement produites. Les matériaux élicités ont été délibérément exclus afin de préserver l'intégrité du discours spontané au sein du jeu de données. La transcription a été réalisée par des locuteurs entraînés de la langue et revue pour sa cohérence. Les décisions d'annotation ont été vérifiées de manière itérative pour assurer la fiabilité entre les textes.

## 5. Schéma d'annotation

Le corpus est annoté manuellement en utilisant une approche dirigée par des experts, informée par une analyse descriptive préalable de la structure nominale de l'Ògè. L'annotation a été réalisée au niveau du token et comprend un étiquetage morpho-syntaxique couvrant toutes les classes de mots. Les tokens ont été segmentés selon les limites orthographiques des mots établies lors de la transcription. Les données annotées sont organisées dans un format tabulaire structuré, chaque token étant associé à son étiquette de partie du discours (POS) correspondante et à son étiquette de classification DP. Le schéma d'annotation attribue des catégories de parties du discours aux noms, pronoms, déterminants, adjectifs, verbes et autres éléments fonctionnels. Bien que tous les tokens reçoivent des étiquettes POS pour préserver la complétude contextuelle, l'accent principal de l'annotation analytique repose sur les catégories nominales, à savoir les noms, pronoms, déterminants et modificateurs nominaux.

Une caractéristique centrale du schéma est le marquage explicite des noms nus en contraste avec les syntagmes nominaux modifiés. Les noms nus sont identifiés comme des têtes nominales apparaissant sans modification apparente dans leur contexte syntaxique local. Les expressions nominales modifiées sont annotées avec un marquage clair des éléments modificateurs et de leur relation structurelle avec le nom principal.

Puisque les formes nominales en Ògè demeurent morphologiquement stables à travers les contextes, une attention particulière a été consacrée à identifier la variation des modificateurs et à assurer une catégorisation cohérente. Les décisions d'annotation ont été guidées par des critères descriptifs établis lors d'analyses linguistiques antérieures. Les cas limites ont été examinés de manière itérative à travers les textes pour maintenir la cohérence. Un guide d'annotation écrit a été développé pour assurer l'application systématique des définitions de catégories dans tout le corpus. Des exemples obtenus par élicitation dérivés des mêmes récits ont été consultés lors de l'annotation pour résoudre les cas ambigus et confirmer les interprétations structurelles. Cependant, ces matériaux obtenus par élicitation n'ont pas été incorporés dans le corpus lui-même. Cette approche a permis de s'assurer que l'annotation restait ancrée dans le discours naturel tout en bénéficiant d'une validation linguistique contrôlée.

## 5.1 Cadre de classification DP

En plus de l'étiquetage morpho-syntaxique et de l'annotation au niveau nominal, le corpus intègre un cadre de classification structuré pour les Syntagmes Déterminants (DPs). Ce cadre s'appuie sur les conventions établies de glosses et d'abréviations, en particulier les Règles de Glossage de Leipzig et les propositions connexes pour l'annotation morphologique (par exemple, Corbett, 2000 ; Corbett, 2006 ; Creissels, 2006), tout en les adaptant aux propriétés structurelles des expressions nominales Ògè. Le système de classification distingue entre les configurations de DP simples et complexes attestées dans les récits. Les catégories comprennent les pronoms indépendants, les noms nus, les démonstratifs, les quantificateurs, les numéraux (cardinaux et ordinaux) et les constructions nominales à plusieurs éléments. Les DP complexes sont codés par des étiquettes de composition qui reflètent leur structure interne, telles que:

N (Nom)

BARE N (nom nu)

N + A (nom + adjectif)

N + PRO (nom + pronom)

D + N (démonstratif + nom)

CARD + N (Cardinal + Nom)

Q + N (quantificateur + nom)

N + N (nom + nom)

Structures multi-éléments (par exemple, D + N + N + PRO)

Pour illustrer davantage le schéma d'annotation, le Tableau 1 fournit des exemples représentatifs de configurations de DP sélectionnées observées dans le corpus.

p03-01.png

Tableau 1 : Exemples de configurations DP dans le corpus Ògè

L'utilisation de conventions d'abréviation systématiques assure la cohérence avec les pratiques d'annotation morphologique plus larges tout en permettant une granularité suffisante pour capturer les modèles de DP spécifiques à la langue. Plutôt que d'imposer des modèles syntaxiques définis de l'extérieur, le schéma reflète les régularités de distribution observées dans le corpus. Cette couche de classification DP complète l'étiquetage morpho-syntaxique au niveau des tokens en fournissant des informations structurelles sur la composition des syntagmes nominaux. Il permet une analyse quantitative de la complexité du DP et facilite la modélisation computationnelle future de la structure nominale en Ògè.

## 5.2 Distribution des types de DP dans le corpus

Le cadre de classification DP permet l'observation quantitative des configurations de syntagmes nominaux à travers le corpus. L'inspection préliminaire des données annotées indique que les noms nus et les constructions simples de nom-modificateur sont parmi les types de DP les plus fréquents. Des structures multi-éléments impliquant des démonstratifs, des numéraux, des pronoms et des adjectifs apparaissent également, en particulier dans des contextes descriptifs ou contrastifs au sein des récits. Bien que le corpus n'ait pas été conçu comme une enquête statistique sur la fréquence des DP, l'annotation révèle des motifs de distribution systématiques. Les noms nus apparaissent fréquemment dans des contextes où les référents sont donnés par le discours ou contextuellement récupérables. Les DP modifiés tendent à se produire dans des environnements nécessitant une désambiguïsation, une emphase ou une élaboration descriptive. La présence de DP structurellement complexes, y compris des configurations multi-éléments (par exemple, démonstratif + nom + pronom), démontre que la structure nominale Ògè présente des strates internes qui peuvent être systématiquement capturées par annotation. Cette diversité distributionnelle renforce l'intérêt d'incorporer une classification au niveau du DP en plus de l'étiquetage POS au niveau du token.

L'analyse quantitative future du corpus pourrait explorer davantage les corrélations entre la complexité du DP et la fonction du discours, étendant ainsi l'applicabilité de la ressource à la modélisation informatique de la structure nominale des expressions.

## 6. Modification nominale et noms nus en Ògè

Les expressions nominales dans les récits en Ògè apparaissent à la fois sous forme de noms nus et de syntagmes nominaux modifiés. Une propriété structurelle centrale observable dans le corpus est l'invariance morphologique des formes nominales à travers ces contextes. Le raffinement référentiel est obtenu par l'ajout d'éléments modificateurs tandis que la tête nominale reste formellement stable. Les noms nus sont fréquents tout au long des récits et sont pleinement interprétables dans le contexte. Ils apparaissent typiquement lorsque les référents sont donnés dans le discours ou récupérables contextuellement, et dans de tels cas, le noyau nominal seul suffit à identifier le référent visé. Une inspection préliminaire du corpus suggère que les constructions de noms nus constituent une proportion substantielle des occurrences nominales, en particulier dans les contextes de suivi des participants au sein du discours narratif. Les syntagmes nominaux modifiés, en revanche, introduisent des informations descriptives, contrastives ou quantificatives qui affinent l'interprétation. Les modificateurs nominaux contribuent à la spécificité, à l'emphase et à la différenciation entre les entités. Leur distribution n'est pas arbitraire; plutôt, les modificateurs ont tendance à se produire dans des contextes où les locuteurs visent à mettre en évidence des propriétés saillantes, à désambiguiser la référence ou à signaler la proéminence narrative. Les données suggèrent donc que la modification nominale en Ògè est structurellement stratifiée plutôt que morphologiquement codée : les distinctions sémantiques et discursives sont réalisées par la structure compositionnelle plutôt que par l’alternance de têtes. Du point de vue de l'annotation, la distinction entre les noms nus et les syntagmes nominaux modifiés a nécessité des critères structurels plutôt que des critères de niveau de surface. Parce que les formes nominales ne varient pas morphologiquement selon les contextes, la présence ou l'absence de modification doit être déterminée par la configuration syntaxique et l'interprétation contextuelle. Cette approche structurelle a guidé le codage explicite des noms nus et des éléments modificateurs au sein du schéma d'annotation.

## 6.1 Exemple annoté illustratif

Pour illustrer le schéma d'annotation et la distinction entre les noms nus et les syntagmes nominaux modifiés, considérons les extraits suivants du corpus.

p04-01.png

Dans cette phrase, ùwà 'ferme' fonctionne comme un nom nu. Le DP est constitué uniquement d'une tête nominale sans déterminant, numéral ou modification adjectivale. Le nom conserve sa forme morphologique canonique, et l'interprétation repose sur la familiarité contextuelle au sein du récit.

p04-02.png

Ici, l'expression nominale comprend un modificateur de quantification. La tête nominale apparaît sous sa forme morphologique stable, tandis que l'élément modificateur apporte une spécification sémantique supplémentaire. Dans le schéma d'annotation, le nom est marqué comme NOUN, et le modificateur est encodé comme faisant partie d'une configuration DP structurée reflétant sa composition interne.

p04-03.png

Dans cet exemple, l'expression nominale contient plusieurs éléments, ce qui illustre une configuration DP plus complexe. L'annotation capture à la fois le noyau nominal et la structure interne des éléments modificateurs. Dans le corpus, de tels contrastes sont systématiquement marqués: les noms nus sont annotés comme des têtes nominales sans balises de modificateur associées, tandis que les phrases nominales modifiées incluent un encodage explicite des éléments modificateurs et de leur relation structurelle avec le nom de tête. Ces exemples montrent comment l'annotation capture les variations structurellement significatives tout en préservant la stabilité de la forme de la tête.

## 6.2 Défis de l'annotation et perspectives linguistiques

Le processus d'annotation a révélé des défis qui soulignent la nécessité d'une conception de corpus linguistiquement informée pour les langues sous-dotées. Comme observé dans les travaux antérieurs, les schémas d'annotation développés pour les langues bien dotées ne se transfèrent pas toujours de manière simple à des systèmes structurellement distincts (Bird, 2009; Zeman et al., 2020). En Ògè, l'absence d'alternance morphologique apparente entre les contextes nus et modifiés signifie que la modification ne peut être identifiée par la morphologie de surface seule. Au lieu de cela, la configuration structurelle et le contexte du discours doivent guider les décisions d'annotation. Un défi récurrent impliquait de distinguer les constructions de modificateurs étroitement intégrés des séquences potentiellement lexicalisées. Dans certains cas, les éléments modificateurs apparaissent à proximité du nom et présentent une distinction phonologique ou orthographique réduite, soulevant des questions de segmentation et de catégorie. Des problèmes de segmentation similaires ont été documentés dans les efforts d'annotation pour les langues morphologiquement riches et sous-dotées en ressources (Bender, 2011). Ces cas ont nécessité une comparaison itérative entre textes et une consultation de données recueillies pour garantir la cohérence.

Un défi supplémentaire concernait l'interprétation sensible au discours. Les noms nus peuvent fonctionner différemment selon qu'un référent est nouvellement introduit, précédemment mentionné ou contextuellement important. Bien que le statut du discours ne soit pas directement encodé dans la couche d'annotation, les décisions d'annotation ont été éclairées par le contexte narratif pour assurer une identification précise des têtes nominales et des structures modificatrices. L'interaction entre la structure nominale et la prominence discursive est centrale dans la modélisation de la référence (Joshi et al., 2020), renforçant l'importance de la précision structurelle dans l'annotation de corpus.

Ensemble, ces observations montrent que l'annotation précise de la structure nominale Ògè nécessite des critères structurels et sensibles au discours plutôt que des diagnostics purement morphologiques. Le corpus résultant reflète les distinctions internes à la langue tout en restant adapté à la modélisation computationnelle et à la réutilisation dans des contextes de traitement automatique du langage naturel à ressources limitées.

## 7. Cas d'utilisation et implications pour le TAL

Le corpus annoté prend en charge l'étiquetage morphosyntaxique et l'identification des syntagmes nominaux en contexte peu doté. Comme les limites des DP et leur structure interne sont explicitement encodées, le jeu de données peut servir de matériel d'entraînement supervisé pour les expériences de détection de limites de syntagmes nominaux, d'étiquetage de séquences et d'analyse syntaxique structurelle. Le marquage explicite des têtes nominales et des éléments modificateurs fournit une entrée structurée adaptée à la modélisation de la composition DP interne et au suivi des références.

En tant que ressource linguistiquement fondée, le corpus fournit une base pour les applications de TAL impliquant l'ògè et les langues autochtones africaines apparentées. La stabilité morphologique des formes nominales, combinée à la variation de la réalisation des modificateurs, fournit un environnement contrôlé pour étudier la modélisation de la structure nominale dans des contextes à faibles ressources. La distinction explicite entre les noms nus et les syntagmes nominaux modifiés peut faciliter les approches d'apprentissage supervisé ou par transfert pour la modélisation de la structure nominale. En outre, l’ensemble de données peut soutenir la recherche comparative entre les langues autochtones africaines présentant des modèles nominaux similaires.

## 8. Éthique, limites et disponibilité des données

Le corpus est constitué de récits folkloriques culturellement ancrés enregistrés au sein de la communauté linguistique. Les textes ne contiennent pas d'informations personnelles sensibles, et aucune donnée privée identifiable n'est incluse. Les récits représentent du matériel oral traditionnel plutôt que des récits personnels contemporains. La ressource vise à appuyer les efforts de documentation linguistique et de préservation numérique tout en respectant la propriété communautaire des connaissances culturelles.

La présente version contient environ 4 667 jetons et se concentre spécifiquement sur la structure nominale et l'annotation au niveau DP. Bien que l'étiquetage morpho-syntaxique soit fourni pour tous les tokens, une annotation syntaxique de dépendance plus profonde et des traits au niveau du discours ne sont pas inclus à ce stade. Les récits annotés représentent une première version tirée d'un corpus plus large de données Ògè collectées sur plusieurs décennies, y compris des matériaux narratifs et élicités supplémentaires. Les travaux futurs étendront le cadre d'annotation à d'autres textes au sein de cette archive plus vaste. Le corpus annoté sera déposé dans le dépôt SADiLaR dans un format numérique structuré adapté à la réutilisation. La publication inclura les textes annotés ainsi que la documentation du schéma d'annotation et du cadre de classification DP afin de faciliter la reproductibilité et la poursuite des recherches.

## 9. Conclusion

Cet article a présenté un corpus morpho-syntaxique annoté manuellement de dix récits folkloriques Ògè (environ 4 667 jetons), avec un accent structuré sur les expressions nominales. La ressource combine un étiquetage morpho-syntaxique au niveau du token avec un cadre de classification DP linguistiquement fondé qui distingue explicitement les noms nus des syntagmes nominaux modifiés. En capturant à la fois des configurations nominales simples et complexes, le corpus documente des propriétés structurelles centrales à la référence et à l'organisation du discours en Ògè.

La conception de l'annotation démontre comment une analyse linguistique descriptive détaillée peut informer le développement de ressources numériques réutilisables pour les langues sous-dotées. En tant que jeu de données accessible au public, le corpus fournit une infrastructure fondamentale pour le travail computationnel sur l'ògè, y compris l'étiquetage morphosyntaxique, la détection des frontières de syntagmes nominaux et la modélisation de la structure nominale dans des contextes peu dotés. Plus largement, ce travail soutient les efforts en cours pour élargir les ressources numériques structurées pour les langues autochtones africaines et pour renforcer leur présence dans la recherche computationnelle.

## 10. Références bibliographiques

Bender, E. M. (2011). On Achieving and Evaluating Language-independence in NLP. Linguistic Issues in Language Technology, 6.

Bird, S. (2009). Last Words: Natural Language Processing and Linguistic Fieldwork. Computational Linguistics, 35(3), 469-474.

Corbett, G. G. (2000). Number. Cambridge University Press.

Corbett, G. G. (2006). Agreement. Cambridge: Cambridge University Press.

Creissels, D. (2006). Syntaxe générale une introduction typologique 1: catégories et constructions.

Lehmann, C. (1982). Directions for Interlinear Morphemic Translations. Folia Linguistica, 16.

Joshi, P., Santy, S., Budhiraja, A., Bali, K., & Choudhury, M. (2020, July). The State and Fate of Linguistic Diversity and Inclusion in the NLP World. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 6282-6293).

Orife, I., Kreutzer, J., Sibanda, B., Whitenack, D., Siminyu, K., Martinus, L., Ali, J. T., Abbott, J., Marivate, V., Kabongo, S., Meressa, M., Murhabazi, E., Ahia, O., Van Biljon, E., Ramkilowan, A., Akinfaderin, A., Öktem, A., Akin, W., Kioko, G., . . . Bashir, A. (2020). Masakhane - Machine Translation for Africa. ArXiv. https://arxiv.org/abs/2003.11529

Nekoto, W., Marivate, V., Matsila, T., Fasubaa, T., Fagbohungbe, T., Akinola, S. O., ... & Bashir, A. (2020). Participatory Research for Lowresourced Machine Translation: A Case Study in African Languages. In Findings of the Association for Computational Linguistics, EMNLP (pp. 2144-2160).

Nivre, J., De Marneffe, M. C., Ginter, F., Hajic, J., Manning, C. D., Pyysalo, S., ... & Zeman, D. (2020). Universal Dependencies v2: An Evergrowing Multilingual Treebank Collection. In Proceedings of the twelfth language resources and evaluation conference (pp. 4034-4043).
