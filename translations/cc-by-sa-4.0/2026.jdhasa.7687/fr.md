> Machine translation (fr) of "Representational Adequacy in Bantu Language Resources: Tone as a Case for Relational Language Databases" by Mpho Primus, Sabine Zerbian, https://upjournals.up.ac.za/index.php/dhasa/article/view/7687, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Adéquation représentationnelle dans les ressources linguistiques bantoues : le ton comme cas pour les bases de données linguistiques à graphes de propriétés

Mpho Primus, Sabine Zerbian

**Affiliations**  
Mpho Primus  
Sabine Zerbian  
SARChI Chair in Big Data and the  
Institute of Linguistics: English  
Social Sciences  
University of Stuttgart  
University of Johannesburg  
Germany  
South Africa  
  


## Résumé

Les modèles de langage traitent généralement le texte orthographique comme suffisant, mais pour les langues bantoues comme le sesotho, ce texte omet des caractéristiques linguistiques telles que le ton et la qualité des voyelles – ce qui entraîne des ambiguïtés. Nous soutenons qu'il s'agit d'un problème de représentation, et non de données. Nous proposons de passer des corpus statiques à des bases de données multimodales, versionnées et à graphe de propriétés qui relient l'orthographe à la parole, la phonologie, la morphologie, la syntaxe, la sémantique, la variation et la provenance, permettant la génération d'ensembles de données spécifiques à la tâche. Le développement de telles bases de données nécessite une expertise linguistique; nous esquissons un programme pour renforcer la capacité de créer des représentations phonologiques et phonétiques, y compris le ton, pour une utilisation informatique.

## 1 Introduction et contexte

## 1.1 Motivation

Le développement des grands modèles de langage a intensifié les efforts visant à augmenter la quantité de données numériques disponibles pour les langues africaines. Ce travail est nécessaire car les langues africaines restent substantiellement sous-représentées dans les ressources numériques utilisées pour entraîner et évaluer les technologies linguistiques contemporaines (Primus, 2025). Cependant, la rareté des ressources n'est pas seulement un problème de quantité. C'est aussi un problème de représentation.

Les ressources linguistiques informatiques commencent généralement par une représentation écrite de la langue. Le texte est collecté, normalisé, segmenté, étiqueté et converti en ensembles de données pour des tâches telles que la traduction automatique, l'analyse des sentiments, la reconnaissance d'entités nommées, l'identification de la langue ou la modélisation de la langue. Même les ressources de parole utilisent fréquemment la transcription orthographique comme représentation symbolique primaire alignée sur le signal acoustique. Cette approche suppose implicitement que la chaîne écrite contient, ou fournit des preuves suffisantes pour récupérer, les distinctions linguistiques pertinentes pour la modélisation computationnelle. Pour de nombreuses langues, cependant, l'orthographe est une représentation partielle de la structure linguistique. Des caractéristiques qui sont contrastives dans la parole peuvent être absentes de l'écriture ordinaire. Les distinctions morphologiques ou phonologiques peuvent par conséquent se décliner en formes orthographiques identiques.

## 1.2 Le problème de la représentation

Les langues bantoues offrent un cas important pour examiner les limites des ressources informatiques centrées sur l'orthographe. La plupart des langues bantoues sont tonales, pourtant le ton n'est fréquemment pas représenté dans l'orthographe. D'autres distinctions linguistiques, y compris la qualité des voyelles et des aspects de la structure prosodique, peuvent également être incomplètement représentées.

Le travail fondateur de Greenberg (Greenberg, 1948) a établi le ton comme une caractéristique phonologique reconstruite du proto-bantou, tandis qu'Odden (1988) a montré la diversité considérable de l'organisation tonale à travers les langues bantoues. Certains systèmes présentent un ton lexicalement contrastif; dans d'autres, les modèles de tonalité sont fortement conditionnés par la structure morphologique ou prosodique. Dans les deux cas, les distinctions tonales linguistiquement actives ne doivent pas nécessairement être visibles dans l'orthographe.

Le sesotho illustre les conséquences computationnelles particulièrement clairement. L'orthographe laisse le ton non marqué et réduit les qualités phonémiquement distinctes des voyelles moyennes sous les graphèmes e et o. L'orthographe du sesotho utilise cinq lettres de voyelles (a, e, i, o, u), tandis que le système vocalique sotho-tswana distingue plus de qualités de voyelles que l'orthographe ne marque ; les graphèmes e et o correspondent chacun à plus d'un phonème vocalique (voir Cole, 2000 et Khoali, 1991 pour le système vocalique sotho-tswana et sa représentation orthographique). Pensez à la phrase de question o batlang? (que veux-tu ?, deuxième personne du singulier) et ó batlang? (que veut-il/elle ?, troisième personne du singulier de la classe 1), discuté par Roux et Wissing (2017) ; l'accent aigu ici est une convention de transcription phonologique utilisée pour indiquer le contraste tonal, et non l'orthographe standard du sesotho. La même séquence orthographique o correspond à différentes interprétations grammaticales en fonction de la réalisation tonale du marqueur sujet : la deuxième personne du singulier et le marqueur classe-1 de la troisième personne sont associés à différentes représentations tonales. Parce que l'orthographe ne marque pas le ton, les deux formes sont écrites de manière identique.

Pour un modèle de calcul basé sur l'orthographe, l'entrée pertinente peut donc être identique, alors que les analyses linguistiques correspondantes diffèrent:

p02-01.png

p02-02.png

Ici, O(x) représente la forme orthographique et L(x) une analyse linguistique plus riche contenant des informations grammaticales et phonologiques. Le contexte peut fournir des preuves à partir desquelles un modèle peut attribuer des probabilités à des interprétations alternatives, mais la récupération probabiliste n'est pas équivalente à la représentation de la distinction linguistique dans la ressource elle-même. Augmenter la quantité de données exprimées dans la même représentation orthographique ne résout pas ce problème : un milliard de tokens orthographiques ne peuvent pas directement encoder un contraste que l'orthographe laisse systématiquement non spécifié.

Le problème n'est pas que l'orthographe du sesotho soit déficiente en tant que système d'écriture. Les orthographies sont des représentations sélectives et ne sont pas destinées à coder toutes les propriétés phonologiques, phonétiques, morphologiques ou prosodiques de la parole. Le problème de calcul se pose lorsque cette représentation sélective est traitée comme s'il s'agissait d'une représentation complète du langage.

Nous distinguons donc trois cas qui sont souvent confondus: les distinctions que l'orthographe n'encode pas directement; les distinctions qui peuvent néanmoins être déduites probabilistiquement du contexte; et les distinctions qui nécessitent des preuves phonologiques, phonétiques ou acoustiques supplémentaires parce qu'aucune quantité de texte orthographique ne peut les fournir. Le ton et la qualité des voyelles moyennes en Sesotho relèvent de la troisième catégorie aux fins de modélisation computationnelle, même lorsque des tokens individuels sont contextuellement désambiguïsables.

Le problème devient encore plus important lorsque la langue elle-même varie ou change. Roux et Wissing (2017) font état de variations intergénérationnelles substantielles dans le ton du sesotho et décrivent un système potentiellement « en état de flux ». Une ressource statique peut donc confondre omission orthographique, variation linguistique, incertitude d'annotation, différences démographiques et changement diachronique. L'adéquation représentationnelle nécessite une ressource capable de maintenir ces dimensions distinctes.

## 1.3 Approche centrée sur la base de données

Nous proposons un passage de jeux de données statiques à des bases de données linguistiques versionnées, multimodales et sous forme de graphes de propriétés, à partir desquelles des jeux de données spécifiques à une tâche peuvent être générés de manière reproductible. Cette approche s'appuie sur les travaux antérieurs en matière de construction de ressources centrées sur les bases de données, y compris les bases de données lexicales relationnelles pour les systèmes de parole et de langage (Gibbon et Trippel, 2000), les modèles de bases de données pour des données linguistiques diverses (Magidow, 2015), et les grandes bases de données typologiques (Haynie et al., 2023 ; List et al., 2025). La structure proposée lierait l'orthographe à l'audio, aux mesures phonétiques, aux représentations phonologiques, à la morphologie, à la syntaxe, à la sémantique, aux métadonnées des locuteurs et à l'incertitude d'annotation.

## 1.4 Contribution

Le présent document apporte trois contributions liées entre elles. Premièrement, il distingue la couverture des ressources linguistiques de l'adéquation représentationnelle et montre pourquoi l'augmentation du volume de données orthographiques ne peut pas récupérer les distinctions linguistiques que l'écriture laisse systématiquement non spécifiées.

Deuxièmement, en utilisant le ton en sesotho et dans le groupe sotho-tswana plus large comme étude de cas, il propose une architecture de base de données multimodale à graphe de propriétés qui relie l'orthographe à des informations phonologiques, phonétiques, morphologiques, grammaticales, de locuteur et de provenance.

Troisièmement, il relie cette architecture de ressources à une initiative d'enseignement interdisciplinaire dans laquelle les étudiants acquièrent les compétences linguistiques et computationnelles nécessaires pour créer des annotations de ton fiables pour de telles ressources. Nous utilisons le sotho-tswana comme étude de cas, qui est S30 dans la classification de Guthrie, parlé par 16 millions de personnes rien qu'en Afrique du Sud ainsi qu'au Botswana et au Lesotho.

Il s’agit d’un document de position et d’architecture : nous présentons un schéma et un programme de recherche, pas un système mis en œuvre. La contribution réside dans l'argumentation représentationnelle, la spécification du schéma et le pipeline d'enseignement, plutôt que dans une base de données achevée ou une évaluation empirique.

## 1.5 Structure du document

Dans cet article, nous passons en revue les ressources existantes dans la Section 2 et présentons le problème de représentation dans la Section 3. Dans la section 4, nous présentons l'architecture de base de données de graphes de propriétés proposée. Dans la section 5, nous présentons les grandes lignes d'une initiative d'enseignement conjointe qui a deux objectifs: Premièrement, transmettre les connaissances linguistiques de base sur les systèmes de ton (sud) africains comme une partie certes spécialisée mais encore classique d'un programme d'une maîtrise en linguistique. Deuxièmement, appliquer ces connaissances linguistiques fondamentales dans le domaine interdisciplinaire des humanités numériques et fournir des données de ton étiquetées à utiliser dans le développement des bases de données multicouches mentionnées ci-dessus. La Section 6 discute des limitations, et la Section 7 conclut.

## 2 Couverture et adéquation représentationnelle

## 2.1 Ressources existantes en langues africaines

Des progrès substantiels ont été réalisés dans le développement de ressources informatiques pour les langues africaines. Le corpus du National Centre for Human Language Technology (NCHLT) soutient la reconnaissance automatique de la parole à travers les langues officielles d'Afrique du Sud (Barnard et al., 2014) ; MasakhaNER soutient la reconnaissance d'entités nommées (Adelani et autres, 2022) ; AfriSenti et SAfriSenti fournissent des ressources pour l'analyse de sentiments (Muhammad et autres, 2023 ; Mabokela et al., 2025) ; et SERENGETI étend considérablement le pré-entraînement et l'évaluation multilingues à travers les langues africaines et les variétés linguistiques (Adebara et al., 2023).

Ces ressources démontrent une dimension importante du progrès : la couverture. La couverture peut se référer au nombre de langues représentées, au nombre de locuteurs enregistrés, au nombre de jetons collectés, au nombre de tâches prises en charge ou à la gamme de domaines inclus.

Suivant Bender et Friedman (2018, p. 589), nous considérons que l'adéquation représentationnelle signifie dans quelle mesure une ressource informatique préserve les distinctions linguistiques nécessaires à son utilisation prévue. Comme ils l'observent, une large couverture ne garantit pas la profondeur de représentation pour une question donnée, et une petite ressource spécialisée peut être profondément adéquate pour ses phénomènes cibles malgré une portée limitée. Cette distinction est cruciale car l'augmentation de la quantité de données et l'amélioration de la représentation sont des réponses à des problèmes différents.

## 3 Ce que l’orthographe laisse non représenté

## 3.1 De la forme orthographique à l'analyse linguistique

Dans les langues sotho-tswana, le ton participe aux niveaux lexical et grammatical et interagit avec la structure morphologique et prosodique (Cole, 2000; Khoali, 1991; Marlo, 2013; Zerbian, 2017). L'exigence computationnelle n'est donc pas simplement d'ajouter une étiquette de ton à un mot. Une représentation utile doit préserver les relations entre la forme orthographique, le morphème ou la construction grammaticale, sa spécification tonale sous-jacente, la réalisation tonale de surface, et le domaine prosodique dans lequel s'appliquent les processus tonaux.

Le même principe s'applique à la qualité des voyelles. Un e ou un o orthographique n’encode pas en lui-même la qualité phonémique de la voyelle moyenne réalisée, ni ne contient les mesures acoustiques correspondantes. Des informations telles que les valeurs de F1 et F2, la durée, les contours de fréquence fondamentale et l'alignement avec le signal de parole doivent provenir d'autres couches de représentation.

La distinction peut être exprimée comme suit:

p03-01.png

Lorsqu'une ressource computationnelle est dérivée principalement de chaînes orthographiques,

p03-02.png

où R<sub>text</sub> désigne l'information explicitement récupérable à partir de la représentation textuelle et R<sub>language</sub> désigne l'ensemble des distinctions linguistiques potentiellement pertinentes pour l'analyse.

## 3.2 Représentations sous-jacentes et de surface

Le ton démontre également pourquoi une seule couche d'annotation est insuffisante. Une spécification tonale sous-jacente et sa réalisation en surface sont des objets liés mais non identiques. Khoali (1991) analyse la propagation du ton haut comme s'appliquant au sein du mot phonologique et traite le downstep au niveau du syntagme, tandis que Zerbian et Barnard (2009) montrent que la réalisation acoustique d'un seul ton haut en sotho du Nord peut impliquer un pic F0 retardé. Une ressource qui ne stocke que le mot orthographique et une étiquette de surface perd donc la relation entre le ton lexical ou grammatical, la règle ou la contrainte qui l'affecte, le domaine prosodique et le résultat acoustique observé.

À des fins de calcul, ces relations sont importantes parce que différentes tâches nécessitent différentes vues du même événement linguistique. Une tâche de traitement de texte peut nécessiter l'orthographe et la morphologie ; une tâche de prédiction de ton peut nécessiter des spécifications tonales sous-jacentes et un contexte grammatical ; la synthèse vocale peut nécessiter une structure tonale de surface et des preuves acoustiques. La ressource doit donc préserver ces analyses séparément tout en maintenant des liens explicites entre elles.

## 3.3 Variation, incertitude et provenance

L'adéquation représentationnelle exige également que la variation reste visible plutôt que d'être normalisée. Roux et Wissing (2017) rapportent des différences intergénérationnelles dans l'utilisation fonctionnelle du ton du sesotho, y compris des cas où les jeunes locuteurs ont fait un usage limité ou nul du contraste tonal dans o batlang?. Une seule étiquette catégorielle peut donc obscurcir le phénomène étudié. Le point n’est pas que l’orthographe omet les métadonnées du locuteur – elle ne prétend pas les encoder – mais qu’une ressource linguistiquement adéquate doit être capable de représenter les annotations concurrentes, l’identité et la confiance de l’annotateur, l’âge et la région du locuteur, l’historique d’utilisation de la langue, les mesures acoustiques, la date d’enregistrement, les représentations sous-jacentes et de surface, et la provenance des décisions analytiques ultérieures.

La variation ne devrait pas être automatiquement traitée comme du bruit à éliminer avant la modélisation. Elle peut constituer elle-même une information linguistique. Cette exigence motive une architecture de ressources dans laquelle les observations linguistiques et les relations entre elles peuvent être stockées, interrogées, révisées et versionnées sans les réduire à une seule représentation plate. La variation des locuteurs est donc mieux comprise comme une exigence de métadonnées et de provenance sur la ressource, plutôt que comme une lacune supplémentaire dans le système orthographique.

## 4 Architecture de base de données : Un modèle de graphe de propriétés

Les sections précédentes établissent à la fois l'écart de représentation et les types d'informations linguistiques qui doivent rester distinctes. Cette section traduit ces exigences en une architecture de ressources de graphe de propriétés dans laquelle les informations orthographiques, phonologiques, phonétiques, grammaticales, de locuteur et de provenance peuvent être liées sans être réduites à une seule couche d'annotation. L'architecture présentée ici est la proposition des auteurs. Elle s'appuie sur GrAF/LAF (Ide et Suderman, 2007; International Organization for Standardization, 2012) et sur des modèles de bases de données antérieurs, mais le schéma et le module d'enseignement sont notre propre contribution; aucun système existant par NCHLT ou d'autres projets n'est revendiqué.

## 4.1 Nombre minimum de couches liées

Un corpus est un échantillonnage méthodique de l'usage d'une langue ; un jeu de données est une collection délimitée préparée pour l'analyse ou la modélisation ; et une base de données est un système géré et interrogeable reliant des observations par le biais d'un schéma explicite. La chaîne de ressources que nous proposons est : base de données linguistique → procédure de requête et d'échantillonnage documentée → jeu de données versionné → modèle et résultat d'évaluation. Les ensembles de données fixes restent essentiels pour les expériences comparables, mais ils fonctionnent comme des sorties reproductibles plutôt que des représentations complètes d'un langage.

## 4.2 Un fondement issu de la théorie des graphes

Les couches seules n'encodent pas la manière dont les unités linguistiques à différents niveaux interagissent. Un ton ne se trouve pas simplement dans une couche de "phonologie" ; il est simultanément lié à une syllabe spécifique, un morphème qui conditionne son comportement, une courbe acoustique dans le signal, et un locuteur dont la production peut varier. La capture de ces dépendances multidimensionnelles nécessite un modèle formel de relations, pas seulement de catégories.

Le Graph Annotation Format (GrAF), introduit par Ide et Suderman (2007), fournit une base formelle pour représenter les annotations linguistiques comme des graphes interconnectés plutôt que des étiquettes isolées. GrAF a été développé dans le cadre de l'ISO Linguistic Annotation Framework (LAF) (Organisation internationale de normalisation, 2012) et permet l'application d'algorithmes de traversée et d'analyse de graphes à des données linguistiques annotées.

Nous proposons une architecture de base de données à graphes de propriétés dans laquelle les objets linguistiques – énoncés, mots, morphèmes, syllabes, phonèmes, tons, événements de qualité vocalique, domaines prosodiques, locuteurs et annotations – sont représentés comme des nœuds, et leurs interactions sont représentées comme des arêtes typées et dirigées. Le terme graphe de propriétés est utilisé ici dans son sens technique de base de données, et n'est pas équivalent au modèle de données relationnel : les systèmes relationnels utilisent SQL et des tables normalisées, les systèmes de graphes de propriétés utilisent des langages de requête tels que Cypher ou Gremlin, et les systèmes RDF utilisent SPARQL. Le choix d'un graphe de propriétés est motivé par le besoin de représenter plusieurs analyses concurrentes et des relations typées parmi les strates linguistiques, suivant l'approche basée sur les graphes de GrAF.

p05-01.png

Tableau 1 : Couches liées minimales dans le modèle de ressource centré sur la base de données.

Formellement, la base de données est un graphe de propriétés dirigé et étiqueté G = (V, E, Σ, P ), où V est l'ensemble des nœuds, E ⊆ V × Σ × V est l'ensemble des arêtes étiquetées, Σ est l'ensemble des types d'arêtes (relations), et P assigne des propriétés clé-valeur aux nœuds et aux arêtes. Cette structure supporte plusieurs relations qui sont difficiles à préserver dans un corpus plat.

Premièrement, il préserve les analyses concurrentes multiples. La chaîne orthographique o de l'énoncé o batlang ? devient un nœud ; il se connecte via une arête HAS_ORTHOGRAPHIC_FORM à cette chaîne. De manière cruciale, il se ramifie également via des arêtes HAS_PHONOLOGICAL_INTERPRETATION vers deux nœuds phonologiques distincts : l'un représentant le marqueur de sujet de la deuxième personne du singulier (associé à un motif tonal spécifique) et l'autre représentant le marqueur de sujet de la classe-1 de la troisième personne. Plutôt que de forcer une seule étiquette arbitrée, le graphe permet aux deux candidats de coexister, avec des arêtes portant des probabilités, des scores de confiance ou des identifiants d'annotateurs. Cela aborde directement le problème de la représentation de la variation et de l'incertitude, tel que soulevé par Roux et Wissing (2017).

Deuxièmement, le parcours de graphe permet de récupérer les informations perdues par l'orthographe. Une requête peut suivre un chemin depuis un nœud graphème (e ou o), à travers ses arêtes RE-ALISES_PHONEME, jusqu'à des nœuds de qualité de voyelle distincts, chacun annoté avec des propriétés acoustiques (contours de formants, durée). De là, la traversée peut continuer jusqu'au nœud lexical ou grammatical que la voyelle distingue. Cela transforme la base de données en une machine générative pour résoudre la sous-spécification.

Troisièmement, la théorie des graphes fournit un formalisme naturel pour les processus prosodiques et tonaux qui opèrent à travers les domaines. En sesotho, la propagation du ton haut, la dissociation et le downstep ne sont pas limités à des syllabes individuelles ; ils s'appliquent à travers des domaines prosodiques tels que le mot phonologique ou le syntagme phonologique (Khoali, 1991). Dans le graphe, un nœud PROSODICDOMAIN se connecte via des arêtes DOMAINS à ses syllabes constituantes et via des arêtes CONDITIONS à des règles tonales spécifiques. Une requête peut ainsi traverser d'un ton lexical à un morphème, à travers son domaine prosodique, jusqu'au ton de surface sur une syllabe distante—rendant la relation entre les formes sous-jacentes et de surface explicite et interrogeable par machine. Cela est impossible avec un corpus plat de chaînes orthographiques.

## 4.3 Types de relations clés

Le schéma formalise les types de relations clés, y compris, mais sans s'y limiter, ceux du tableau 2.

Le graphe n'est donc pas seulement un format de stockage mais une représentation des connaissances dans laquelle les relations linguistiques restent explicites et interrogeables. Il permet de générer des jeux de données computationnels à partir de chemins sélectionnés à travers la ressource tout en préservant les analyses plus riches, la provenance et l'incertitude dont ces jeux de données sont issus.

## 4.4 Mise en œuvre et interopérabilité

Les implémentations candidates incluent des bases de données de graphes de propriétés telles que Neo4j avec Cypher, et des entrepôts de triplets RDF interrogés avec SPARQL où l'interopérabilité sémantique est la priorité. Une implémentation relationnelle reste possible via des tables de nœuds et d'arêtes dans un système tel que PostgreSQL, mais le schéma principal est un graphe de propriétés, et tout encodage relationnel est un mappage de ce schéma plutôt que sa définition. Le tableau 3 donne cette correspondance : chaque étiquette de nœud se mappe à une table, chaque type d'arête à une table d'arêtes avec des clés étrangères source et cible, et les propriétés de nœuds et d'arêtes à des colonnes ou des champs JSONB. L'exemple détaillé ci-dessous est spécifié en termes de graphe de propriétés ; des formulations SQL et Cypher équivalentes peuvent être dérivées des tableaux 1–3.

p06-01.png

Tableau 2 : Types de relations clés dans le schéma de base de données basé sur les graphes.

Pour la sérialisation et l'échange, JSON-LD ou RDF/Turtle prennent en charge l'interopérabilité sémantique, GraphML prend en charge l'échange de graphes et les exportations de type CSV ou CoNLL-U prennent en charge les pipelines de traitement du langage naturel (NLP) en aval. Le schéma est également conçu pour être exportable vers LAF/-GrAF (Ide et Suderman, 2007 ; International Organization for Standardization, 2012), ELAN et CoNLL-U. Nous ne prétendons pas inventer des annotations multicouches : LAF/GrAF, UIMA, ELAN et CoNLL-U fournissent déjà une infrastructure substantielle pour représenter et échanger des annotations multicouches. Notre contribution est un schéma de tonalité et de qualité des voyelles spécifique au domaine, ainsi qu'un pipeline de génération et d'enseignement centré sur la base de données, qui peut être mis en œuvre en plus de ces normes plutôt qu'à leur place.

## 4.5 Un exemple de graphe détaillé : o batlang ?

L'ambiguïté introduite dans l'Introduction peut désormais être représentée de manière computationnelle. Pour o batlang?, le graphe conserve les analyses de la deuxième personne du singulier et de la troisième personne de classe 1 comme des interprétations distinctes mais liées de la même forme orthographique.

La figure 1 illustre un fragment du graphe pour cet énoncé. Le nœud d'énoncé U1 se connecte via des arêtes HAS_ORTHOGRAPHIC_WORD aux nœuds de mot W1 (o) et W2 (batlang). Le mot W1 se ramifie via des arêtes HAS_MORPHEME en deux nœuds de morphème : M1 (marqueur de sujet, classe 1, ton sous-jacent H) et M2 (marqueur de sujet, 2e personne du singulier, ton sous-jacent L). Chaque nœud de morphème se connecte via des arêtes HAS_UNDERLYING_TONE aux nœuds de tonalité appropriés.

À partir des nœuds de tonalité sous-jacents, les arêtes REALISES_AS encodent les règles tonales qui s'appliquent. Pour le marqueur de sujet de classe 1, la propagation du ton haut peut s'appliquer à travers le domaine prosodique, produisant un ton haut de surface sur la syllabe suivante. Pour la deuxième personne du singulier, le ton bas est réalisé comme un ton bas de surface. Ces tons de surface sont stockés sous forme de nœuds liés par des arêtes HAS_SURFACE_TONE aux nœuds de syllabe correspondants.

p07-01.png

Tableau 3: Mappage entre le schéma de graphe de propriétés et un encodage relationnel.

Crucialement, le graphe est également lié au signal acoustique. Le nœud d'énoncé U1 se connecte via des arêtes ALIGNED_TO à des nœuds de phonèmes, qui à leur tour se connectent via des arêtes HAS_VOWEL_QUALITY à des nœuds de qualité de voyelle contenant des mesures de formants (F1, F2, durée) à partir de l'audio réel. Cela permet à un chercheur d'interroger non seulement l'interprétation phonologique mais aussi la réalisation phonétique.

La figure 1 visualise cette structure. Le graphe rend explicite ce que l'orthographe cache : plusieurs analyses phonologiques, leurs réalisations de surface régies par des règles, et leurs corrélats acoustiques—tout cela dans une seule représentation interrogeable.

L'exemple travaillé montre comment une forme orthographique peut rester liée à des analyses grammaticales concurrentes, leurs représentations tonales et les preuves acoustiques correspondantes. Un nœud PROSODICDOMAIN (omis de la figure pour des raisons de lisibilité) peut en outre connecter les syllabes sur lesquelles s'applique la propagation du ton haut, préservant la relation entre le ton sous-jacent, la structure prosodique et la réalisation de surface.

## 4.5.1 Génération de représentations spécifiques à la tâche

La valeur du graphe ne réside pas dans le fait de prétendre qu’une base de données peut inférer des distinctions pour lesquelles il n’existe aucune preuve, mais dans le fait de permettre aux preuves disponibles d’être assemblées en représentations spécifiques à la tâche. Une requête peut parcourir, à partir d'un graphème sous-spécifié tel que <e>, des analyses alternatives de phonèmes ou de qualité vocalique, leurs mesures acoustiques et les contextes lexicaux ou grammaticaux dans lesquels ils se produisent. L'ensemble de données résultant peut donc n'exposer que les couches requises pour une tâche particulière tout en conservant des liens vers l'analyse linguistique plus complète et sa provenance.

p07-02.png

Figure 1 : Un fragment du graphe proposé pour l'énoncé o batlang?. Le graphe conserve deux analyses morphologiques concurrentes (classe 1 vs. 2ème personne du singulier), chacune avec des tons sous-jacents et des réalisations de surface distinctes, tout en établissant simultanément un lien avec le signal acoustique.

## 5 Un module d’enseignement interdisciplinaire

Pour transmettre les connaissances académiques sur le ton linguistique qui est une condition préalable nécessaire pour fournir des données étiquetées par ton pour le développement et l'entraînement de systèmes centrés sur des bases de données, nous avons développé une initiative d'enseignement interdisciplinaire. Le cours fait partie du programme de MA "Linguistique théorique et comparative" à l'Université de Stuttgart dans le module "Ton et intonation".

## 5.1 Le curriculum linguistique

Le sotho-tswana a un système à deux tons commun aux langues bantoues, H étant le ton actif. Le ton est pertinent au niveau lexical et grammatical, les règles de ton s'appliquent au sein des syntagmes (voir Cole, 2000 pour une description exhaustive du système tonal), et il existe un nombre limité de changements de hauteur intonationnels (Zerbian, 2017).

Après une session introductive sur la définition et la notation du ton linguistique, sa répartition parmi les langues du monde et le paysage linguistique en Afrique du Sud et en Afrique australe, le cours se déroulera en huit sessions

fournir un aperçu des systèmes de tons du monde entier et de l'approche théorique, en utilisant le manuel de Yip (2002).

initier les étudiants aux fondements théoriques du ton linguistique dans le cadre de la phonologie autosegmentale (Goldsmith, 1990),

entraîner les étudiants à analyser des jeux de données sur le ton, par exemple, Odden (2005), chapitre 10,

présenter la phonétique du ton (p. ex., Zerbian et Barnard, 2009), ses indices acoustiques et sa présentation visuelle dans Praat,

familiariser les étudiants avec la structure morphologique de base du sotho-tswana telle qu'elle se rapporte aux distinctions tonales pertinentes

illustrer les fonctions lexicales et grammaticales du ton en sotho-tswana au moyen de paires minimales tonales,

exemplifier les règles de ton en Sotho-Tswana,

aborder l’interaction de la prosodie au niveau des mots, des expressions et des phrases (p. ex., Zerbian, 2017);

sensibiliser les étudiants aux questions de multilinguisme et de changement tonal (par exemple, Roux et Wissing, 2017).

## 5.2 Annotation des tons utilisée dans la littératie en IA

Les universités doivent intégrer la littératie en IA dans les programmes de tous les programmes d’études pour préparer leurs diplômés au marché du travail, également en sciences humaines. Par conséquent, la recherche fondamentale sur le ton linguistique sera contextualisée dans le domaine des technologies de la parole et du langage.

Le ton linguistique est utilisé comme cas test pour démontrer la logique générale de l'apprentissage automatique et ses limites. Une brève introduction à l'apprentissage automatique est disponible via le cours d'auto-apprentissage de l'université "AI and you: fit for studies". Une approche algorithmique du ton pour un système de synthèse vocale de texte est présentée à travers une revue de littérature (Raborife et al., 2015). Le logiciel Teachable Machine est entraîné sur le ton pour tester les défis de la reconnaissance du ton pour les systèmes de transcription automatique de la parole.

Pour l'évaluation, les étudiants utiliseront les connaissances linguistiques acquises lors des huit premières sessions fondamentales du cours et entraîneront leurs compétences à annoter des données de parole pour le ton, en s'appuyant sur les informations lexicales et grammaticales sur le ton issues des grammaires (par exemple, (Cole, 2000)) et des dictionnaires, l'inspection visuelle et l'impression auditive de la parole, ainsi que leurs connaissances acquises sur le sandhi tonal dans la parole continue. Un premier corpus de test est constitué de données de parole réelles, enregistrées auprès de 6 participants à Soweto et dans l'État libre, qui comprend des paires minimales et des courtes phrases. En tant que norme méthodologique dans le domaine, l'accord inter-annotateurs sera calculé entre différents annotateurs pour aborder la fiabilité des étiquettes de ton.

La tâche d’annotation dans ce cours répond donc directement au déficit de représentation décrit ci-dessus. L'expression Sesotho o batlang?, par exemple, illustre comment la même séquence orthographique peut correspondre à différentes interprétations grammaticales selon la réalisation tonale (Roux et Wissing, 2017). Bien que les approches à base de règles puissent prédire certains tons, elles ne préservent pas la réalisation acoustique, les domaines prosodiques ou l'incertitude de l'annotateur (Raborife et al., 2015). L'évaluation exige donc des étudiants qu'ils intègrent les preuves lexicales, auditives, acoustiques et à base de règles pour produire des annotations fiables.

En outre, une liste de constructions sera compilée au cours des sessions linguistiques fondamentales pour lesquelles des données de parole supplémentaires doivent être collectées de manière à ce qu'un petit modèle linguistique dispose d'une largeur suffisante d'information tonale disponible pour apprendre dans une approche hybride.

Le cours sera enseigné pour la première fois au semestre d'hiver 2026/27. D'autres données de parole peuvent être transcrites dans le cadre du cours lors des années académiques suivantes.

## 6 Limites

Les annotations manuelles ont toujours été et sont toujours coûteuses en temps et en ressources. Cela s'applique également aux étiquettes de ton créées dans le cadre de l'évaluation finale du cours telle que proposée dans cet article et est sans aucun doute une limitation en ce qui concerne le développement du système.

Une autre limitation, et en même temps un facteur qui ajoute aux coûts, est la disponibilité limitée des ressources numériques marquées par le ton pour le Sotho-Tswana, par exemple des dictionnaires marqués par le ton, ou des grammaires.

Une autre limitation est le problème de bootstrapping inhérent à l'architecture proposée: le peuplement du graphe avec des annotations phonologiques et tonales nécessite des linguistes experts, mais la rareté de tels experts est précisément le problème que la base de données vise à atténuer. À court terme, nous abordons cette question par le biais de l'initiative d'enseignement décrite à la section 5, qui générera progressivement des annotations. À long terme, la base de données elle-même peut être utilisée pour entraîner des modèles faiblement supervisés qui prédisent des annotations pour de nouvelles données, réduisant ainsi le goulot d'étranglement manuel au fil du temps.

De plus, la transférabilité de cette approche à d’autres langues tonales subsahariennes n’est pas garantie. Le sesotho est l'une des langues bantoues les mieux documentées, avec des ressources existantes telles que des dictionnaires marqués par le ton et des descriptions grammaticales du ton. Pour la grande majorité de ces langues, qui manquent cruellement de ressources, ces ressources fondamentales doivent d'abord être développées. Notre approche représente donc un scénario optimal; pour de nombreuses autres langues, l'étape initiale doit être la documentation linguistique de base avant que l'architecture de base de données proposée ici puisse être appliquée de manière significative.

Enfin, la complexité de l'architecture de base de données proposée introduit un surcoût de mise en œuvre important par rapport aux formats de corpus plus simples et plats. Il existe un compromis inhérent entre la richesse et la consultabilité des données et la facilité de leur création et de leur utilisation. Cet article soutient que, pour le cas spécifique des langues sous-dotées, les avantages scientifiques et pratiques de la représentation plus riche justifient l'investissement initial dans le développement et l'annotation.

## 7 Conclusion

Cet article soutient que la rareté des ressources pour les langues bantoues n'est pas seulement un problème de quantité, mais un problème d'adéquation de la représentation. En utilisant le ton et la qualité des voyelles moyennes en sesotho, nous avons montré que l'orthographe sous-spécifie systématiquement des distinctions qui sont contrastives dans la parole : le ton n'est pas marqué, et cinq lettres de voyelles représentent un système avec plus de qualités de voyelles que l'orthographe ne le marque. Roux et Wissing (2017) documentent la variation dans l'utilisation fonctionnelle du ton dans le o batlang? contraste, et la sous-différenciation orthographique des voyelles moyennes aggrave le problème pour la modélisation computationnelle. Augmenter le volume de données orthographiques ne peut pas directement récupérer les distinctions que l'écriture laisse non spécifiées, même lorsque des tokens individuels sont contextuellement désambiguïsables. Nous avons proposé une architecture de base de données versionnée, multimodale, à graphe de propriétés, suivant GrAF/LAF, qui préserve les analyses concurrentes, la provenance, l'incertitude et les preuves acoustiques, et nous avons esquissé un module d'enseignement interdisciplinaire destiné à renforcer les capacités d'annotation. La contribution est un schéma et un programme de recherche, et non une base de données achevée. Les travaux futurs implémenteront un prototype, évalueront la concordance inter-juges sur les étiquettes de ton et testeront l'interopérabilité avec LAF/GrAF, ELAN et CoNLL-U.

## Remerciements

Les sections 4.2 et 4.3 de cette contribution ont été préparées en utilisant des systèmes génératifs d'IA de manière co-créative. Les systèmes suivants ont été utilisés : Deepseek dans leur version actuelle. La conception du contenu, la sélection, l'évaluation et la responsabilité éditoriale incombent à Mpho Primus et Sabine Zerbian.

## Notes

1 La famille des langues bantoues comprend environ 600 langues parlées en Afrique centrale, australe, orientale et du Sud-Est.

2 Le ton est une caractéristique historiquement héritée des langues bantoues, telle que reconstruite pour la proto-langue (Greenberg, 1948), bien que sa charge fonctionnelle et sa réalisation phonologique varient considérablement d'une langue à l'autre.

3 Une langue bantoue du groupe sotho-tswana parlée principalement au Lesotho et en Afrique du Sud.

6 Note : Les valeurs de formants sont des valeurs illustratives uniquement. Ils ne représentent pas les mesures acoustiques réelles à partir des données de la parole Sesotho.

7 https://www.uni-stuttgart.de/en/study/studyprograms/Theoretical-and-Comparative-Linguistics-M.A./

8 https://www.student.uni-stuttgart.de/digitalservices/skillup/ki-und-du/

9 https://teachablemachine.withgoogle.com/

## Références

I. Adebara, A. Elmadany, M. Abdul-Mageed, and A. Alcoba Inciarte. 2023. SERENGETI: Massively multilingual language models for africa. Findings of the Association for Computational Linguistics: ACL 2023, pages 1498–1537.

D. I. Adelani and others. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508. Association for Computational Linguistics.

E. Barnard, M. H. Davel, C. van Heerden, F. de Wet, and J. Badenhorst. 2014. The NCHLT speech corpus of the south african languages. In Proceedings of the 4th Workshop on Spoken Language Technologies for Under-resourced Languages, pages 194–200.

Emily M. Bender and Batya Friedman. 2018. Data statements for natural language processing. TACL, 6:587–604.

Desmond T. Cole. 2000. An introduction to Tswana grammar. Longman, Cape Town.

Dafydd Gibbon and Thorsten Trippel. 2000. A multi-view hyperlexicon resource for speech and language system development. In Proceedings of the Second International Conference on Language Resources and Evaluation (LREC'00), Athens, Greece. European Language Resources Association (ELRA).

John A. Goldsmith. 1990. Autosegmental and metrical phonology. Blackwell, Oxford.

Joseph H. Greenberg. 1948. The tonal system of proto-bantu. Word, 4(3):196–208.

Hannah J. Haynie, Damián E. Blasi, Hedvig Skirgård, Simon J. Greenhill, Quentin Douglas Atkinson, and Russell David Gray. 2023. Grambank's typological advances support computational research on diverse languages. In Proceedings of the 5th Workshop on Research in Computational Linguistic Typology and Multilingual NLP.

N. Ide and K. Suderman. 2007. GrAF: A graph-based format for linguistic annotations. In Proceedings of the Linguistic Annotation Workshop, pages 1–8, Prague, Czech Republic.

International Organization for Standardization. 2012. Language resource management — Linguistic annotation framework (LAF). Geneva, Switzerland.

B. T. Khoali. 1991. A Sesotho tonal grammar. Ph.D. thesis, University of Illinois at Urbana-Champaign.

Johann-Mattis List et al. 2025. Lexibank 2: Precomputed features for large-scale lexical data. Open Research Europe, 5.

K. R. Mabokela, M. Primus, and T. Celik. 2025. Advancing sentiment analysis for low-resourced african languages using pre-trained language models. PLOS ONE, 20(6):e0325102.

Alexander Magidow. 2015. A relational database model and prototype for storing diverse discrete linguistic data. Journal for Language Technology and Computational Linguistics, 30(1):27–45.

M. R. Marlo. 2013. Verb tone in Bantu languages: Micro-typological patterns and research methods. Africana Linguistica, 19:137–234.

S. H. Muhammad and others. 2023. AfriSenti: A twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981. Association for Computational Linguistics.

David Odden. 1988. Predictable tone systems in bantu. In Autosegmental studies on pitch accent, pages 225–251.

David Odden. 2005. Introducing Phonology. Cambridge, Cambridge University Press.

Mpho Primus. 2025. An inclusive script for the future of ai. Nature Africa.

Mpho Raborife, Sigrid Ewert, and Sabine Zerbian. 2015. Improving a tone labeling algorithm for sesotho. Language Resources and Evaluation, 49(1):19–50.

Justus C. Roux and Daan Wissing. 2017. The status of tone in sesotho: A production and perception study. Nordic Journal of African Studies, 26(4).

Moira Yip. 2002. Tone. Cambridge, Cambridge University Press.

Sabine Zerbian. 2017. Sentence intonation in tswana (sotho-tswana group). In Laura J. Downing and Annie Rialland, editors, Intonation in African Tone Languages, pages 393–434. De Gruyter.

Sabine Zerbian and Etienne Barnard. 2009. Realisations of a single high tone in northern sotho. Southern African Linguistics and Applied Language Studies, 27(4):357–380.
