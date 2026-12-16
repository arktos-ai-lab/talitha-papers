> Machine translation (fr) of "Power Asymmetries, Bias, and AI, a Reflection of Society on Low-Resourced Languages - African Languages as Case Study" by Simbiat Ajao, https://aclanthology.org/2026.africanlp-main.24/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Asymétries de pouvoir, biais et IA : une réflexion de la société sur les langues à faibles ressources - Les langues africaines comme étude de cas

Simbiat Ajao

**Affiliations**  
Simbiat Ajao  
Masakhane  
University of Lagos  


## Résumé

Ces derniers temps, les systèmes d'intelligence artificielle (IA) sont devenus les principaux intermédiaires pour accéder à l'information, aux services et aux opportunités. Actuellement, il existe des préoccupations croissantes quant à la manière dont les inégalités sociales existantes sont reproduites et amplifiées par l'IA. Ceci est particulièrement évident dans les technologies du langage, où un petit nombre de langues dominantes ou ce que nous appellerons les grandes langues et les contextes culturels façonnent l'apprentissage, la conception et l'évaluation des modèles. Cet article examine les intersections des asymétries de pouvoir, des biais linguistiques et de la représentation culturelle dans l'IA, avec un accent majeur sur les langues et les communautés africaines. Nous soutenons que les systèmes actuels de traitement du langage naturel (NLP) reflètent un niveau élevé de déséquilibres mondiaux dans la disponibilité des données, des infrastructures et du pouvoir de décision, marginalisant souvent les langues à faibles ressources et les particularités culturelles. Il est important que nous sachions que la façon dont ces données sont structurées est un grand déterminant dans ce que leur résultat sera. En nous référant à des exemples de reconnaissance vocale, de traduction automatique et de grands modèles linguistiques, nous mettons en évidence les conséquences sociales et culturelles de l'exclusion linguistique, y compris une accessibilité réduite, des malentendus et une invisibilité numérique. Enfin, nous identifions et discutons des voies vers des technologies linguistiques plus équitables, en insistant sur les pratiques de données dirigées par la communauté, la collaboration interdisciplinaire et les cadres d'évaluation sensibles au contexte. En mettant en avant la langue comme une préoccupation à la fois technique et politique, ce travail plaide pour des approches centrées sur l'Afrique en TALN qui promeuvent l'équité, la responsabilité et la justice linguistique dans le développement de l'IA (Bender et al., 2021b) (Masakhane Community, 2020-2025).

## Mots-clés

Asymétries de pouvoir, Biais, IA, Faibles ressources, Traitement du langage naturel africain

## 1 Introduction

Les langues africaines se classent continuellement en tête des classements en termes d'intensité des travaux menés en Intelligence Artificielle (IA) pour favoriser l'inclusivité, en particulier avec les diverses approches pour des données/modèles culturellement ancrés ou nuancés. Les systèmes de traitement du langage naturel (NLP) façonnent de plus en plus la façon dont nous, en tant qu'humains, communiquons, accédons à l'information et participons à la vie numérique. De la naissance des assistants vocaux et de la traduction automatique à la modération automatisée du contenu et aux grands modèles de langage, les technologies de langage ne sont plus secondaires; elles sont infrastructurelles. Cependant, malgré leur déploiement mondial, ces systèmes ne sont pas construits sur un pied d'égalité linguistique.

Dans le contexte du TALN, ces inégalités sont particulièrement visibles dans la représentation inégale des langues du monde. Bien qu'un petit nombre de langues dominantes, notamment l'anglais, reçoivent une attention disproportionnée dans la collecte de données, l'entraînement des modèles et l'évaluation, la grande majorité des plus de 7 000 langues du monde restent sous-représentées ou complètement exclues des technologies linguistiques modernes (Joshi et al., 2020).

La majorité des modèles contemporains de TALN sont entraînés sur des données tirées de manière disproportionnée d'un petit nombre de langues dominantes, en particulier l'anglais. Par conséquent, les langues africaines, malgré leur immense diversité linguistique et leurs millions de locuteurs, restent sous-représentées, sous-performantes ou entièrement absentes dans de nombreux systèmes d'IA. Ce déséquilibre n'est pas seulement technique ; il reflète des asymétries plus profondes de pouvoir, de production des connaissances et d'autorité culturelle.

Les politiques linguistiques coloniales, les infrastructures de recherche limitées et la concentration du développement de l’IA dans le Nord mondial ont tous contribué à la marginalisation des langues africaines dans les espaces numériques (UNESCO, 2021)

Cet article soutient que le biais linguistique dans l'IA est inséparable des structures de pouvoir mondiales. Nous considérons le TAL africain non seulement comme un défi technique de langues peu dotées, mais comme un lieu où les questions d'équité, de représentation et de justice doivent être abordées. En examinant comment le pouvoir opère à travers les données, les modèles et les pratiques d'évaluation, nous visons à redéfinir l'inclusion linguistique comme une exigence centrale de l'IA éthique.

## 2 Travaux connexes

La recherche sur les biais et les inégalités dans l'intelligence artificielle s'est considérablement développée au cours de la dernière décennie, les chercheurs documentant comment les systèmes d'IA reproduisent et amplifient les hiérarchies sociales existantes. Les travaux fondamentaux de (Noble, 2018) démontrent comment les systèmes de recherche et de classement encodent des biais raciaux et genrés, tandis que (Benjamin, 2019) situe ces systèmes dans des structures de pouvoir plus larges, arguant que les préjudices technologiques sont inséparables du contexte social. Ces perspectives fournissent une base essentielle pour comprendre le biais dans le NLP au-delà des mesures purement techniques.

Au sein de la communauté du TALN, plusieurs études ont examiné le biais linguistique et la représentation inégale des langues. (Joshi et al., 2020) fournissent une analyse complète de la diversité linguistique dans le TALN, montrant comment les ensembles de données de référence et l’attention portée à la recherche favorisent de manière écrasante un petit nombre de langues riches en ressources. Leur travail met en évidence la façon dont les pratiques de recherche structurelles, et non les propriétés linguistiques, entraînent des disparités dans les performances des modèles entre les langues. De même, (Bender et al., 2021b) critique les hypothèses de modélisation prédominantes dans le TALN, faisant valoir que de nombreuses architectures traitent implicitement l’anglais comme une norme linguistique, marginalisant ainsi les langues typologiquement diverses. La recherche axée spécifiquement sur les contextes africains souligne davantage le rôle des asymétries de pouvoir. (Birhane, 2020) présente la marginalisation des langues et des communautés africaines comme une forme de colonisation algorithmique, soulignant comment l'extraction de données et le déploiement de modèles se produisent souvent sans une véritable agence locale. Cette perspective s'aligne sur les critiques plus larges du colonialisme des données articulées par (Couldry et Mejias, 2020), qui affirment que les systèmes pilotés par les données reproduisent les schémas historiques d'extraction et de contrôle des ressources. Des études empiriques ont également documenté les conséquences réelles des biais linguistiques. (Koenecke et al., 2020) montrent que les systèmes de reconnaissance vocale commerciaux sont nettement moins performants pour les accents et les dialectes non dominants, illustrant comment la marginalisation linguistique se traduit par des écarts de performance mesurables. Plus récemment, des initiatives NLP menées par des Africains ont commencé à remettre en question les paradigmes de recherche dominants. La communauté de recherche Masakhane promeut des approches collaboratives et pilotées par la communauté pour le NLP des langues africaines, en insistant sur le renforcement des capacités et la production équitable de connaissances. Des efforts complémentaires tels que Lanfrica se concentrent sur la mise en lumière et l'organisation des ressources pour les langues africaines, comblant les lacunes de visibilité dans l'écosystème de recherche. Bien que les travaux existants aient apporté des contributions significatives à la compréhension des biais, de la diversité linguistique et du NLP africain, une grande partie de la littérature traite ces questions de manière isolée. Cet article s’appuie sur ces volets et les relie en mettant explicitement le pouvoir au premier plan comme une lentille analytique unificatrice. En situant le biais linguistique dans le contexte des asymétries historiques et institutionnelles, nous étendons les travaux antérieurs et plaidons pour une approche plus holistique et orientée vers la justice du NLP pour les langues africaines.

## 3 Asymétries de pouvoir dans l'écosystème de l'IA et du TAL

L’asymétrie de pouvoir dans l’IA fait référence à la répartition inégale du contrôle, de l’influence et des avantages dans le développement des technologies langagières (Benjamin, 2019); (Birhane, 2020). Le développement de l'IA se caractérise par une concentration prononcée des ressources, de l'expertise et de l'autorité décisionnelle.

L'anglais fonctionne comme langue par défaut de la recherche en IA, renforçant les normes anglophones dans les jeux de données, les benchmarks et les pratiques d'évaluation. De telles dynamiques reflètent des schémas plus larges de production inégale des connaissances, où les communautés les plus touchées par les systèmes d'IA ont souvent une influence limitée sur leur conception et leur déploiement (Benjamin, 2019). Dans le contexte des langues africaines, cela aboutit à des technologies qui reflètent mal les pratiques linguistiques locales, y compris la variation dialectale, le ton et le code-switching.

Ces asymétries ne sont pas nouvelles mais sont enracinées dans des histoires plus longues de la manière dont les connaissances, les langues et les perspectives africaines ont été systématiquement marginalisées. Comme le soutient (Badawi, 2024), les récits dominants à l'échelle mondiale ont souvent parlé de l'Afrique plutôt que depuis l'Afrique, privilégiant les interprétations externes aux voix et épistémologies indigènes. Ce schéma historique se reproduit dans les systèmes d'IA contemporains, où les langues africaines et les pratiques communicatives sont fréquemment sous-représentées ou considérées comme périphériques. Situer le TAL dans ce contexte historique plus large met en lumière le fait que l'exclusion linguistique dans l'IA n'est pas simplement un oubli technique, mais fait partie d'une lutte continue pour déterminer quelles connaissances sont valorisées, préservées et amplifiées dans les systèmes technologiques mondiaux.

## 3.1 Le langage comme site de pouvoir dans les systèmes d’IA

Le langage est à la fois un outil de communication et un réservoir de culture, de vision du monde et d'identité. En IA, il devient un lieu où le pouvoir s'exerce. Lorsque les systèmes d'IA privilégient certaines langues, ils privilégient également les visions du monde intégrées dans ces langues. En TAL, les choix de modélisation dominants tels que les schémas de tokenisation, les plongements pré-entraînés et les jeux de données de banc d'essai sont optimisés principalement pour les langues indo-européennes. Les langues africaines, dont beaucoup sont tonales, agglutinantes ou présentent une morphologie complexe, sont mal desservies par ces hypothèses (Bender et al., 2021b).

Dans les corpus yorùbá échantillonnés, cette fragmentation se traduit généralement par 23 fois plus de tokens par phrase par rapport aux phrases anglaises exprimant un contenu sémantique équivalent. Les tokeniseurs sous-motifs standard, tels que BPE et WordPiece, fragmentent de manière disproportionnée le texte Yorùbá car ils ignorent la structure morphémique et les unités porteuses de ton, produisant des séquences sous-motifs qui ne s'alignent pas avec des représentations linguistiquement significatives. Cette fragmentation fait s’effondrer les distinctions dépendantes du ton, telles que représentées dans le tableau 1, en modèles de jetons qui se chevauchent, affaiblissant les représentations lexicales et augmentant l’ambiguïté sémantique dans les tâches en aval, y compris la traduction automatique et la reconnaissance d’entités nommées. Dans le même temps, la sur-fragmentation gonfle le nombre de jetons pour le contenu sémantiquement équivalent par rapport à l'anglais, ce qui entraîne des coûts de formation et d'inférence plus élevés dans les modèles basés sur les transformateurs en raison de la complexité quadratique de l'auto-attention et de l'épuisement plus rapide des fenêtres de contexte fixes. Par conséquent, les métriques d'évaluation au niveau des tokens et les benchmarks à contexte fixe pénalisent systématiquement le Yorùbá, faisant apparaître les modèles comme moins efficaces ou performants alors que les disparités observées proviennent principalement d'un désaccord entre le tokeniseur et la langue plutôt que de la complexité linguistique inhérente.

En conséquence, les langues africaines sont souvent traitées comme des déviations d’une norme linguistique présumée plutôt que comme des objets centraux d’étude. Cela renforce une hiérarchie dans laquelle certaines langues sont considérées comme "standard" technologiquement, tandis que d'autres sont présentées comme difficiles, bruyantes ou périphériques.

## 4 Biais dans le pipeline NLP

La recherche et l’innovation en IA sont structurellement biaisées vers les acteurs ayant les plus grandes ressources informatiques, financières et institutionnelles, ce qui entraîne une influence inégale sur les objectifs prioritaires et ceux qui bénéficient le plus des technologies d’IA (Ahmed et Wahed, 2020)

## 4.1 Biais des données

Les données d'entraînement pour les systèmes de TALN sont fortement biaisées vers des sources Web dominées par l'anglais et d'autres langues riches en ressources. Même lorsque des données sur les langues africaines existent, elles sont souvent fragmentées, annotées de manière incohérente ou dépourvues de contexte sociolinguistique. Ces limitations affectent directement les performances et la robustesse du modèle.

## 4.2 Biais du modèle

Les modèles entraînés sur des ensembles de données asymétriques héritent de leurs biais. Des travaux antérieurs ont montré que les systèmes de TAL présentent une précision réduite pour les dialectes et accents non dominants, entraînant des écarts de performance systématiques (Koenecke et al., 2020). Pour les utilisateurs africains, cela se traduit souvent par une reconnaissance vocale peu fiable et une génération de texte culturellement inappropriée.

## 4.3 Biais d'évaluation

Les métriques d'évaluation standard privilégient l'exactitude de surface tout en négligeant l'adéquation culturelle, la signification pragmatique et les caractéristiques de l'alternance codique, éléments centraux de l'usage quotidien de la langue à travers l'Afrique. Ce désalignement renforce l'invisibilité des pratiques communicatives africaines dans les benchmarks de TALN.

## 4.4 Biais algorithmique

Les modèles amplifient les schémas présents dans les données, renforçant souvent les stéréotypes. Exemple : Les systèmes de reconnaissance automatique de la parole fonctionnent mal pour l'anglais vernaculaire afro-américain ou l'anglais nigérian parce que les données d'entraînement sont biaisées. Le biais de l'IA n'est pas accidentel ; il résulte de déséquilibres systémiques dans la collecte, la conception et la validation des données.

p04-01.png

p04-02.png

Tableau 1 : Analyse comparative : Effets de la tokenisation en sous-mots dans le Yorùbá

## 5 Contexte linguistique et socioculturel des langues africaines

L’Afrique est le continent avec la plus longue histoire humaine au monde (Badawi, 2024). Dans ce livre, Badawi a ajouté que l'histoire ne concerne pas seulement le passé, elle informe également notre présent et façonne notre avenir, ce qui explique pourquoi la quête d'un système d'IA numériquement et infrastructurellement inclusif reste constamment valable. Les langues africaines représentent l'une des écologies linguistiques les plus riches et les plus diverses au monde, comprenant plus de 2 000 langues qui s'étendent sur plusieurs familles de langues, notamment Niger-Congo, Afroasiatique, Nilo-Saharan et Khoisan (Guthrie, 1967) ; (Heine et Nurse, 2000). Cette diversité est caractérisée non seulement par le nombre de langues, mais aussi par la variation étendue en morphologie, syntaxe, phonologie et pragmatique. Presque toutes les langues africaines, sinon toutes, sont tonales, morphologiquement riches et reposent fortement sur le sens contextuel, ce qui pose des défis distincts pour les pipelines de TALN standard développés principalement pour une classe ou une famille de langues spécifique différente.

## 5.1 Ancrage socioculturel du sens

La signification dans les langues africaines est souvent façonnée par les normes culturelles, les rôles sociaux, les stratégies de politesse et les connaissances communautaires partagées plutôt que par le contenu sémantique littéral seul (Bamgbose, 1991). Les caractéristiques pragmatiques telles que les titres honorifiques, les termes de parenté, l'indirectivité et la métaphore sont essentielles à l'interprétation, mais sont souvent aplaties ou perdues dans les représentations TAL de surface. Les traductions littérales peuvent donc fausser l'intention, en particulier dans les expressions culturellement denses telles que les idiomes ou les proverbes (Bender et Koller, 2020).

## 5.2 Pouvoir, Représentation et Marginalisation Numérique

Les technologies linguistiques développées sans participation locale risquent de mal représenter les locuteurs ou d'exclure des communautés entières. Les langues minoritaires, les dialectes ruraux et les locuteurs non élitaires sont souvent absents des jeux de données, ce qui conduit à des systèmes d'IA qui encodent la parole urbaine, masculine et élitaire comme normative. Cette exclusion a des conséquences tangibles, en particulier lorsque les systèmes d'IA sont déployés dans des domaines sensibles tels que l'éducation, la santé ou la participation civique.

## 6 Études de cas empiriques et preuves illustratives de la TAL en Afrique

## 6.1 Traduction automatique pilotée par la communauté : le paradigme Masakhane

Langues et Tâches : Traduction automatique (TA) Yorùbá-Anglais, Hausa-Anglais, Kiswahili-Anglais.

Les travaux récents au sein de la communauté Masakhane offrent une illustration concrète de la manière dont les pratiques de recherche centrées sur la communauté améliorent les résultats en TAL pour les langues africaines. Plutôt que de s'appuyer exclusivement sur des corpus parallèles web-scrapés ou hérités souvent dominés par des textes religieux ou coloniaux, Masakhane met l'accent sur la création participative de données impliquant des locuteurs natifs, des linguistes et des traducteurs. Empiriquement, les systèmes de MT formés sur des ensembles de données sélectionnés par la communauté démontrent des améliorations mesurables par rapport aux bases de référence formées sur des corpus plus bruyants. Par exemple, les systèmes Yorùbá-anglais qui préservent les signes diacritiques et appliquent la cohérence orthographique surpassent les lignes de base non diacritées, car les distinctions sensibles au ton réduisent l'ambiguïté sémantique. De même, les modèles de MT Hausa qui tiennent explicitement compte des orthographes Boko et Ajami généralisent mieux à travers les domaines que les modèles entraînés sur un texte homogénéisé.

Cette étude de cas appuie empiriquement l’argument selon lequel la qualité des données, la fidélité linguistique et la participation communautaire sont des déterminants essentiels de la performance des modèles dans les contextes à faibles ressources ((Orife et coll., 2020; Adelani et Alabi, 2021)

## 6.2 Orthographe et signes diacritiques en yorùbá

Langue et tâches: Yorùbá - Étiquetage POS, reconnaissance d'entités nommées (NER), traduction automatique et prétraitement ASR

Le yorùbá est une langue tonale dans laquelle les signes diacritiques encodent des distinctions lexicales et grammaticales essentielles. Cependant, de nombreux ensembles de données accessibles au public omettent les marques de ton et les sous-points, faisant s'effondrer des éléments lexicaux distincts en formes de surface identiques. Cette pratique introduit une ambiguïté systématique dans les tâches en aval. Des expériences empiriques sur plusieurs tâches de TALN en Yorùbá montrent que les modèles entraînés sur du texte entièrement diacrité surpassent constamment ceux entraînés sur du texte dépouillé. Dans le marquage POS et le NER, les modèles sensibles aux diacritiques atteignent une plus grande exactitude et des modèles d'erreur plus interprétables. Dans la MT, la préservation des diacritiques réduit les erreurs de traduction résultant des homographes qui ne diffèrent que par la qualité du ton ou des voyelles. Ce cas met en évidence comment des décisions de prétraitement apparemment mineures peuvent affecter matériellement la performance du modèle et renforce le besoin de stratégies de traitement des données spécifiques à la langue plutôt que de pipelines indépendants de la langue (Alabi et al., 2020; Adelani et Alabi, 2021).

## 6.3 Reconnaissance d'entités nommées dans les langues africaines morphologiquement riches

Amharique (Complexité morphologique)

Dans le cadre de la NER en amharique, les noms de personnes et de lieux apparaissent fréquemment avec des préfixes, des suffixes et des marqueurs de cas attachés. Par exemple, la forme de surface (b-Addis Ababa, in Addis Ababa) combine une préposition (, in) avec le nom du lieu. La tokenisation standard des espaces blancs traite cela comme un seul jeton, ce qui fait que les systèmes NER de base manquent ou étiquettent mal la limite de l'entité. (Gashaw et al., 2020) montrent que la segmentation des morphèmes fonctionnels à partir d’entités nommées, soit par prétraitement morphologique basé sur des règles, soit par tokenisation consciente de la morphologie, conduit à des gains substantiels de performance NER. Lorsqu'ils sont combinés avec des gazetteers de noms de lieux et de personnes éthiopiens, les scores F1 s'améliorent considérablement par rapport aux modèles entraînés sur du texte brut, démontrant que la source d'erreur se situe au niveau de la tokenisation et de la discordance d'annotation plutôt que de la capacité du modèle.

Haoussa (titres et honorifiques)

En haoussa, les noms de personnes sont couramment précédés de titres et d'honorifiques tels que Alhaji, Mallam, Dr., ou Sarki. Dans des phrases comme Alhaji Musa ya isa Abuja (Alhaji Musa est arrivé à Abuja), les modèles NER de base étiquettent souvent Alhaji Musa comme une seule entité ou classent mal Alhaji comme faisant partie du nom. Des études d'annotation empiriques rapportées par (Adelani et Alabi, 2021) démontrent que la séparation explicite des honorifiques des segments de noms dans les directives d'annotation réduit les erreurs de limites d'entités et améliore la cohérence entre les annotateurs. Les modèles entraînés sur de telles annotations linguistiquement informées atteignent une plus grande précision dans les entités PERSON, en particulier dans les nouvelles et les textes administratifs.

Igbo (Composition, Préfixation et Têtes Sémantiques)

L'igbo présente une composition nominale productive et une morphologie dérivationnelle, qui affectent fréquemment les entités nommées. Les noms d'institutions et de lieux incluent souvent des noms communs tels que l (maison), obodo (ville/cité) ou mahadum (université) suivis d'un nom propre, par exemple, l Akwkw Nnamdi Azikiwe (Bibliothèque Nnamdi Azikiwe) ou Obodo Owerri (ville d'Owerri). Dans les pipelines NER standard, ces constructions posent deux défis. Premièrement, la tokenisation basée sur les espaces blancs fragmente les entités sémantiquement unifiées, ce qui amène les systèmes à n'étiqueter que la tête du nom propre (Nnamdi Azikiwe, Owerri) tout en excluant le marqueur institutionnel ou locatif. Deuxièmement, les schémas d'annotation centrés sur l'anglais classifient souvent à tort le composant de nom commun (l, obodo) en tant que contexte de non-entité plutôt qu'en tant que partie de la portée de l'entité nommée. Les études d'annotation empiriques sur la reconnaissance d'entités nommées en Igbo rapportées par (Adelani et Alabi, 2021) montrent que la cohérence de la portée de l'entité s'améliore lorsque les directives d'annotation traitent explicitement de telles compositions nom-nom propre comme des entités nommées uniques. Les modèles entraînés sur ces annotations révisées obtiennent un rappel plus élevé pour les entités ORGANIZATION et LOCATION, en particulier dans les corpus d'actualités et de domaines éducatifs, où de telles constructions sont fréquentes.

En amharique, en haoussa et en igbo, ces exemples démontrent que les erreurs de NER ne sont pas principalement dues à un faible volume de données, mais à des hypothèses linguistiques mal alignées intégrées dans les pipelines NER standard. L'incorporation de la tokenisation sensible à la morphologie, des schémas d'annotation culturellement ancrés et des nomenclatures géographiques localement pertinentes donne des gains de performance cohérents, validant la nécessité d'une conception NER spécifique à la langue dans le TALN africain.

## 7 Implications pour la recherche en TALN africain

Comprendre les langues africaines nécessite de dépasser un cadre purement technique de statut de ressource limitée pour adopter une perspective sociotechnique qui reconnaît la marginalisation historique, l'extraction de données et les relations de pouvoir inégales. Un TAL africain éthique et efficace devrait donc intégrer l'expertise linguistique, l'inclusivité communautaire et des cadres d'évaluation ancrés dans la culture, garantissant que les systèmes d'IA soutiennent la diversité linguistique plutôt que de l'éroder.

## 8 Recadrer les langues africaines au-delà des régions à faibles ressources

Décrire les langues africaines comme de faibles ressources risque de naturaliser leur marginalisation. Ces langues ne sont pas intrinsèquement peu dotées en ressources ; elles ont plutôt été systématiquement sous-soutenues en raison de facteurs historiques et politiques. Le recadrage du problème déplace l’attention de la déficience linguistique perçue vers l’inégalité structurelle.

Crucialement, les langues africaines ne sont pas intrinsèquement sous-dotées. Beaucoup sont parlés par des millions de personnes et ont de riches traditions orales, des systèmes d'écriture établis et des histoires de longue date d'alphabétisation et d'érudition. Leur exclusion des pipelines TAL grand public s'explique mieux par une négligence structurelle que par une déficience linguistique. Les politiques linguistiques coloniales ont privilégié les langues européennes dans l'éducation, la gouvernance et l'édition, influençant les langues qui ont été standardisées, archivées et plus tard numérisées (UNESCO, 2021). Ces choix historiques continuent d'influencer la disponibilité et les priorités de recherche des données contemporaines. Le label « faible en ressources » réduit également la portée de l’innovation technique en présentant les langues africaines principalement comme des problèmes à résoudre par l’augmentation des données ou l’apprentissage par transfert. Si ces techniques sont précieuses, elles risquent de renforcer un récit axé sur le déficit dans lequel les langues africaines sont traitées comme des bénéficiaires de modèles entraînés sur des langues dominantes, plutôt que comme des objets d'étude centraux à part entière. Comme le soutient (Bender et al., 2021b), les choix de modélisation en TALN intègrent souvent des hypothèses sur la structure linguistique qui s'alignent mal avec des langues typologiquement diverses, entraînant des systèmes qui fonctionnent mal malgré leur sophistication technique. Un cadrage alternatif met l'accent sur la redistribution des ressources plutôt que sur la rareté des ressources. De ce point de vue, le défi central n’est pas l’absence de données linguistiques, mais le manque d’investissement soutenu dans la création, l’annotation et la gouvernance des données communautaires. Les initiatives africaines telles que le Masakhane démontrent comment les modèles de recherche collaborative peuvent modifier cet équilibre en mettant l’accent sur l’expertise locale, la propriété partagée et les connaissances contextuelles. Ces efforts remettent en question les pratiques de recherche extractives et soulignent l'importance de construire une capacité à long terme en parallèle des résultats techniques. Réenvisager les langues africaines au-delà du paradigme des ressources limitées a également des implications pour l'évaluation. Les bancs d'essai standard échouent souvent à capturer les caractéristiques clés de l'utilisation des langues africaines, y compris l'alternance codique, la variation dialectale et les significations ancrées culturellement. Traiter ces caractéristiques comme du bruit plutôt que comme un signal marginalise davantage les pratiques communicatives africaines. Des cadres d'évaluation plus inclusifs, informés par la sociolinguistique et les retours des communautés, sont nécessaires pour garantir que les systèmes de TALN servent de manière significative leurs utilisateurs prévus. En fin de compte, aller au-delà de l'étiquette de faible ressource nécessite un changement à la fois dans la langue et la pratique. Cela implique de reconnaître les langues africaines comme des sites de connaissance, d'identité et d'agentivité, et de concevoir des systèmes de TALN qui reflètent cette réalité. Un tel changement s'aligne sur les appels plus larges en faveur de la justice linguistique dans l'IA, où l'équité est comprise non seulement comme une parité dans les métriques de performance, mais comme une participation équitable à la création et à la gouvernance des technologies linguistiques (Benjamin, 2019) ; (Birhane, 2020).

## 9 Rôles des parties prenantes clés dans l'avancement du TAL africain

Le développement de systèmes de TAL pour les langues africaines est influencé par l'interaction de plusieurs parties prenantes, chacune contribuant des formes distinctes d'expertise, de ressources et de contraintes. Les travaux antérieurs suggèrent que les progrès en NLP africain sont les plus constants lorsque les responsabilités sont réparties entre les institutions politiques, les communautés de recherche, les acteurs industriels et les bailleurs de fonds internationaux, plutôt que concentrées au sein d'un seul secteur (Joshi et al., 2020) (Bird, 2020).

## 9.1 Gouvernements africains : cadres politiques et ressources publiques

Les gouvernements africains influencent la recherche en TALN principalement par le biais de la politique linguistique, des infrastructures publiques et de l'accès aux ressources textuelles détenues par l'État. La reconnaissance par le gouvernement des langues indigènes dans l'éducation, l'administration et les médias contribue à la disponibilité et à la standardisation des matériaux écrits, ce qui, à son tour, affecte la disponibilité des données pour le TALN (UNESCO, 2021).

## 9.2 Communautés de recherche locales : expertise linguistique et conception de tâches

Les universités, les instituts de recherche et les initiatives menées par la communauté apportent des connaissances linguistiques, une expertise en annotation et une compréhension contextuelle difficiles à obtenir par des approches automatisées à grande échelle seules. Les preuves empiriques de projets pilotés par la communauté tels que Masakhane montrent que les jeux de données développés avec l'implication directe de locuteurs natifs et de chercheurs locaux présentent une fidélité linguistique plus élevée et des définitions de tâches plus claires (Orife et al., 2020) (Adelani et Alabi, 2021). Pour des langues comme le yorùbá et le haoussa, les chercheurs locaux sont particulièrement bien placés pour identifier les problèmes liés à la marque tonale, à l'usage des honorifiques, à la variation orthographique et aux phénomènes d'alternance codique qui affectent directement la modélisation et l'évaluation. Leur rôle est donc central pour garantir que les hypothèses de recherche s'alignent sur l'usage réel de la langue, plutôt que sur des abstractions inférées.

## 9.3 Industrie : Capacité technique et expérience de déploiement

Les acteurs de l'industrie apportent une expertise en ingénierie, une infrastructure de calcul et une expérience en déploiement à grande échelle. Ces capacités sont particulièrement pertinentes pour l'entraînement et la mise en service de modèles qui fonctionnent sous des contraintes de latence, de mémoire et de coût dans le monde réel. Dans les contextes des langues africaines, les systèmes soutenus par l'industrie tels que la reconnaissance vocale ou les agents conversationnels pour le kiswahili ou le haoussa ont démontré la faisabilité du déploiement du TAL au-delà des cadres de recherche.

Dans le même temps, des études antérieures indiquent que le développement axé sur l’industrie tend à prioriser l’évolutivité et la réutilisation, ce qui peut bénéficier d’une collaboration avec des équipes de recherche informées sur le plan linguistique pour s’assurer que les caractéristiques spécifiques à la langue sont adéquatement représentées (Bender et al., 2021a). Vue de cette façon, la participation de l’industrie complète la recherche universitaire et communautaire en traduisant les prototypes en systèmes utilisables tout en bénéficiant d’une validation linguistique externe.

## 9.4 Financement international : Favoriser la capacité de recherche à long terme

Les organisations de financement internationales jouent un rôle facilitateur en soutenant la formation, l'accès aux infrastructures et les programmes de recherche durables, en particulier dans les contextes où le financement local pour la recherche computationnelle est limité. Au-delà des projets individuels, les mécanismes de financement influencent les pratiques de recherche par le biais des exigences liées à l'ouverture, à la collaboration et au développement des capacités (Birhane, 2023).

Les preuves issues des initiatives de TALN en Afrique suggèrent que les modèles de financement mettant l'accent sur le leadership local, les ressources ouvertes et les partenariats à long terme sont associés à une participation plus large et à des résultats de recherche plus réutilisables (Adelani et Alabi, 2021). En ce sens, les bailleurs de fonds internationaux agissent moins en tant que directeurs des agendas de recherche et plus en tant que facilitateurs d'écosystèmes de recherche stables.

Ensemble, la littérature indique que la recherche en TALN africaine bénéficie de rôles complémentaires des parties prenantes : les gouvernements fournissent des politiques et des ressources publiques, les communautés de recherche locales contribuent à l'ancrage linguistique, l'industrie soutient le déploiement et l'échelle, et les financements internationaux permettent la continuité et le renforcement des capacités. Plutôt que d'attribuer les défis à un seul groupe, les preuves existantes montrent que la coordination et l'alignement entre ces acteurs sont un facteur clé pour réduire les goulots d'étranglement structurels liés à la disponibilité des données, aux hypothèses de modélisation et à la pertinence de l'évaluation (Joshi et al., 2020)(UNESCO, 2021).

## 10 Conclusion

Cet article a soutenu que le biais linguistique dans l'IA est fondamentalement façonné par les asymétries de pouvoir dans le développement mondial de l'IA. Les langues africaines sont marginalisées non pas en raison de limitations techniques inhérentes, mais en raison des inégalités historiques, institutionnelles et politiques intégrées dans l'écosystème du TALN. La construction de technologies linguistiques équitables et inclusives nécessite de redistribuer le pouvoir sur les données, les modèles, et l'évaluation pour inclure les communautés dont les langues sont modélisées. Un avenir éthique pour l'IA dépend de la reconnaissance de la langue comme un lieu de justice, d'identité, et d'agentivité. Une IA véritablement intelligente doit être multilingue, culturellement ancrée, et responsable envers tous ses utilisateurs.

## Références

David Ifeoluwa Adelani and Jesujoba Oluwadara Alabi. 2021. Deep learning approaches for low-resource african languages. In Proceedings of the 3rd Workshop on African Natural Language Processing (AfricaNLP). Association for Computational Linguistics.

Nur Ahmed and Muntasir Wahed. 2020. The dedemocratization of ai: Deep learning and the compute divide in artificial intelligence research. Preprint, arXiv:2010.15581.

Jesujoba Oluwadara Alabi, David Ifeoluwa Adelani, and 1 others. 2020. Massively multilingual neural machine translation in low-resource settings. In Proceedings of the 2nd Workshop on African Natural Language Processing (AfricaNLP). Association for Computational Linguistics.

Zeinab Badawi. 2024. An African History of Africa: From the Dawn of Humanity to Independence. Penguin Books, London.

Ayo Bamgbose. 1991. Language and the nation : the language question in sub-saharan africa.

Emily M. Bender, Timnit Gebru, Angelina McMillanMajor, and Shmargaret Shmitchell. 2021a. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, pages 610-623, New York, NY, USA. Association for Computing Machinery.

Emily M. Bender, Timnit Gebru, Angelina McMillanMajor, and Shmargaret Shmitchell. 2021b. On the dangers of stochastic parrots: Can language models be too big? . In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, page 610623, New York, NY, USA. Association for Computing Machinery.

Emily M. Bender and Alexander Koller. 2020. Climbing towards NLU: On meaning, form, and understanding in the age of data. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5185-5198, Online. Association for Computational Linguistics.

Ruha Benjamin. 2019. Race After Technology: Abolitionist Tools for the New Jim Code. Polity.

Steven Bird. 2020. Decolonising speech and language technology. In Proceedings of the 28th International Conference on Computational Linguistics, pages 3504-3519, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Abeba Birhane. 2020. Algorithmic colonization of africa. SCRIPTed, 17(2):389-409.

Abeba Birhane. 2023. Algorithmic colonization of africa. In Imagining AI: How the World Sees Intelligent Machines. Oxford University Press.

Nick Couldry and Ulises A Mejias. 2020. The costs of connection: How data are colonizing human life and appropriating it for capitalism. Social Forces, 99(1):e6-e6.

Ibrahim Gashaw, Solomon Teferra Abate, and Mengistu Tachbelie. 2020. Named entity recognition for amharic using deep learning. In Proceedings of the 2nd Workshop on African Natural Language Processing (AfricaNLP), Seattle, USA. Association for Computational Linguistics.

Malcolm Guthrie. 1967. Comparative bantu: An introduction to the comparative linguistics and prehistory of the bantu languages.

B. Heine and D. Nurse. 2000. African Languages: An Introduction. African Languages: An Introduction. Cambridge University Press.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293, Online. Association for Computational Linguistics.

Allison Koenecke, Andrew Nam, Emily Lake, Joe Nudell, Minnie Quartey, Zion Mengesha, Connor Toups, John R. Rickford, Dan Jurafsky, and Sharad Goel. 2020. Racial disparities in automated speech recognition. Proceedings of the National Academy of Sciences, 117(14):7684-7689.

Masakhane Community. 2020-2025. Masakhane: Machine translation for africa. Online; accessed 2025-12-22.

S.U. Noble. 2018. Algorithms of Oppression: How Search Engines Reinforce Racism. NYU Press.

Iroro Orife, David Ifeoluwa Adelani, Jade Abbott, and 1 others. 2020. Masakhane: Machine translation for africa. In Proceedings of the 2nd Workshop on African Natural Language Processing (AfricaNLP). Association for Computational Linguistics.

UNESCO. 2021. Recommendation on the Ethics of Artificial Intelligence. UNESCO.
