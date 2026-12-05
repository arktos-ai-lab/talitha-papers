> Machine translation (fr) of "Multilingual NLP for African Healthcare: Bias, Translation, and Explainability Challenges" by Ugochi Okafor, https://aclanthology.org/2025.africanlp-1.32/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NLP multilingue pour les soins de santé africains: biais, traduction et défis d'explicabilité

Ugochi Okafor

**Affiliations**  
Ugochi Okafor  
Data Science Nigeria

## Résumé

Les technologies linguistiques ont considérablement progressé, mais les langues africaines restent sous-représentées dans le traitement du langage naturel (NLP) et la traduction automatique (MT) en raison de la rareté des données, de la complexité linguistique et des contraintes informatiques. Les modèles à grande échelle tels que No Language Left Behind (NLLB-200) et Flores-200 ont fait des progrès dans l’expansion de la traduction automatique pour les langues à faibles ressources, mais des défis importants subsistent dans leur adaptation aux soins de santé et aux applications spécifiques aux domaines dans les contextes africains.

Cet article explore les modèles multilingues de TALN et de traduction dans les soins de santé africains, en évaluant des approches telles que Masakhane-MT pour la traduction, Masakhane-NER pour la reconnaissance d’entités nommées (REN) et AfromT pour l’adaptation de domaine. En se concentrant sur des langues comme le swahili, le yoruba et le haoussa, l'évaluation met en lumière les biais, les inégalités linguistiques et les disparités de performance à travers une revue de la littérature et une analyse des modèles existants.

Des cas d'utilisation tels que l'analyse des pleurs de nourrissons d'Ubenwa pour le diagnostic de l'asphyxie et les modèles de traduction entraînés sur les jeux de données de référence Flores-200 démontrent à la fois le potentiel et les limites dans les applications du monde réel. Nos résultats soulignent la nécessité de systèmes d'IA adaptés culturellement, explicables, qui intègrent la diversité linguistique, les principes d'IA éthique et la collecte de données pilotée par la communauté. Les limitations incluent les préoccupations concernant la qualité des jeux de données, les biais dans les corpus d'entraînement et le manque de benchmarks spécifiques aux soins de santé pour les langues africaines. Nous proposons des stratégies pour l'atténuation des biais, une meilleure représentation des jeux de données et des modèles de TALN alignés culturellement, avec un accent sur l'accessibilité des données, l'équité et le déploiement équitable de l'IA dans les soins de santé africains.

## 1 Introduction

La sous-représentation des langues africaines dans le TALN et la TA reste un obstacle majeur au développement équitable des technologies linguistiques pilotées par l'IA. Malgré l'essor des grands modèles multilingues, la grande majorité des langues africaines manquent de ressources, de données d'entraînement et d'infrastructure informatique nécessaires pour des applications de TAL de haute qualité. L’initiative Masakhane, un effort communautaire visant à construire des ressources de TALN pour les langues africaines, a démontré des progrès significatifs en matière de TA et de NER (Orife et al., 2020). Cependant, des défis tels que la documentation manquante, la mauvaise tokenisation et la difficulté d'adapter les modèles à des domaines spécialisés comme la santé restent des obstacles au progrès.

La plateforme Lanfrica a été développée pour aider les chercheurs à trouver et utiliser des jeux de données de langues africaines, mais davantage de travail est nécessaire pour garantir que ces jeux de données soient largement disponibles et bien annotés (Emezue et Dossou, 2020). Résoudre ces problèmes est crucial pour étendre les applications du TALN à des domaines critiques tels que les soins de santé, où des traductions précises et des modèles sensibles au contexte sont essentiels pour la sécurité des patients et une communication clinique efficace.

Cet article passe en revue les modèles de TAL multilingues existants, en évaluant leur efficacité dans les applications de santé africaines. En comparant Masakhane-MT, Masakhane-NER, AfromT et NLLB, cette étude met en évidence les disparités en matière de précision de la traduction, de la reconnaissance des entités nommées et de l'adaptation des modèles aux structures linguistiques africaines. En outre, la recherche identifie les lacunes critiques en matière d’équité, de transparence et d’explicabilité de l’IA dans les applications d’IA médicale, proposant des stratégies d’atténuation des biais et d’amélioration du modèle spécifique au domaine.

## 2 Revue de la littérature

## 2.1 Traitement automatique des langues multilingues et santé en Afrique

Les récentes avancées en TAL multilingue ont considérablement amélioré la traduction et la compréhension des langues à travers divers paysages linguistiques.

Cependant, ces améliorations restent concentrées dans les langues à ressources élevées, laissant les langues africaines sous-représentées en raison de la rareté des données, des inefficacités de la tokenisation et des biais dans les modèles d’IA (Joshi et al., 2020; Nekoto et al., 2020).

Les modèles à grande échelle tels que mT5, DeepSeek, LLaMA 3 et No Language Left Behind (NLLB) de Meta AI ont étendu leur support aux langues à faibles ressources, mais leurs performances restent sous-optimales pour les langues africaines, en particulier dans des domaines spécialisés tels que les soins de santé.

## 2.2 Cadres TAL examinés et leurs applications

Plusieurs efforts et initiatives de recherche en TALN se sont concentrés sur les langues africaines, contribuant à l'amélioration des modèles de traduction et des systèmes de traitement de texte. Toutefois, malgré ces avancées, des défis majeurs subsistent, notamment dans le domaine médical. Les sous-sections suivantes examinent des cadres importants et leur pertinence pour les soins de santé.

## 2.2.1 Masakhane NLP : Traduction automatique pilotée par la communauté

Masakhane NLP est une initiative de recherche open-source qui développe des modèles de traduction automatique pour les langues africaines grâce à des efforts collaboratifs (Nekoto et al., 2020). En utilisant des ensembles de données tels que JW300, Masakhane a créé des modèles de traduction pour plus de 30 langues africaines (Orife et al., 2020). Malgré son succès dans la promotion de la recherche et la création d'ensembles de données, des défis persistent:

Les scores BLEU pour les langues africaines restent inférieurs à 25, nettement inférieurs à ceux des homologues européens (Orife et al., 2020).

Les modèles luttent avec la complexité morphologique et les variations dialectales, conduisant à des inexactitudes de traduction.

Il y a un manque d'ensembles de données spécifiques au domaine, en particulier dans les domaines médical et scientifique, limitant l'application dans les soins de santé.

Par exemple, un chatbot en swahili entraîné sur les modèles de Masakhane a eu du mal avec la terminologie médicale, ce qui a conduit à des interprétations erronées potentiellement nuisibles des ordonnances (Adelani et al., 2021).

## 2.2.2 Aucune langue restante (NLLB) : mise à l'échelle de la traduction à faibles ressources

Le projet No Language Left Behind (NLLB) de Meta AI vise à améliorer la traduction pour les langues à faibles ressources, en introduisant NLLB-Seed et le benchmark Flores-200 (Costa-jussà, 2022). Tout en obtenant une amélioration de 40% des scores BLEU par rapport aux modèles précédents, la NLLB-200 reste confrontée à des défis:

Dans les traductions de soins de santé, NLLB-200 a présenté des échecs critiques, tels que la traduction erronée des instructions de dosage médical en swahili, ce qui pourrait entraîner une utilisation dangereuse des médicaments (Iyamu, 2024).

Le modèle a montré une mauvaise adaptation à la diversité dialectale, conduisant à la désinformation dans les messages de santé publique.

La détection automatique de la toxicité était biaisée, signalant de manière disproportionnée les traductions en langues africaines comme non sûres (Organisation mondiale de la santé, 2024).

Ces résultats mettent en évidence l'écart entre les métriques de qualité de traduction et l'applicabilité dans le monde réel, en particulier dans les contextes médicaux où l'exactitude est cruciale.

Une lacune notable est l'absence de corpus parallèles open-source, spécifiques aux soins de santé dans les langues africaines. Alors que Masakhane-NER comprend des annotations limitées liées à la santé, et AfromT introduit un corpus de traduction médicalement aligné, celles-ci restent naissantes. L'ensemble de données Ubenwa utilisé pour l'analyse des pleurs infantiles est l'une des rares ressources validées cliniquement, mais il est basé sur l'audio et limité en diversité linguistique. La rareté des jeux de données textuels liés à la santé empêche un entraînement robuste des modèles, un benchmarking inter-langues et la reproductibilité en NLP médical. L'accès public à des corpus médicaux représentatifs culturellement reste essentiel pour faire progresser ce domaine.

## 2.2.3 AfromT : Traduction automatique spécifique au domaine

AfromT est un cadre de traduction spécifique au domaine conçu pour améliorer les traductions scientifiques et médicales pour les langues africaines (Iyamu, 2024). Malgré une amélioration de 19% par rapport à Google Translate, il a tout de même affiché des performances inférieures de 25% à celles des modèles entraînés sur des langues bien dotées en ressources. Les principales limitations incluent :

AfromT a eu du mal avec la terminologie médicale technique, ce qui a entraîné un taux d’erreur de 25 % plus élevé dans les traductions médicales en swahili et en haoussa par rapport à l’anglais et au français (Bapna et Firat, 2022).

Le modèle était inefficace pour les langues riches en dialectes comme l'igbo, où les nuances linguistiques manquantes altèrent la signification médicale.

Dans les études examinées, la représentation des langues demeure biaisée. Masakhane-MT et NER couvrent principalement des langues largement parlées telles que le swahili, le haoussa, le yoruba et l'amharique. Les langues moins dotées de ressources comme le fon, le tigrinya et le krio sont sous-représentées ou entièrement exclues. NLLB-200 et Flores-200 améliorent l’étendue avec plus de 40 langues africaines, mais même ces ensembles de données ont une qualité inégale et une couverture de domaine éparse. Ce déséquilibre entrave la performance équitable du modèle, en particulier pour les langues parlées par des populations marginalisées ou rurales.

## 2.3 Problèmes de biais et d'équité dans le TALN africain

Les biais dans les modèles de TALN entraînés sur des ensembles de données centrés sur l’Occident posent des risques importants lorsqu’ils sont appliqués aux langues africaines, en particulier dans les soins de santé (Bommasani et al., 2021). Des études ont trouvé:

Les dialogueurs médicaux entraînés sur des corpus médicaux occidentaux ont mal diagnostiqué des symptômes 30 % plus fréquemment lorsqu'ils étaient utilisés dans des langues africaines (Khanuja, 2023).

Les modèles de traduction n'ont pas réussi à rendre avec précision les termes diagnostiques, augmentant la probabilité de désinformation médicale (Organisation mondiale de la santé, 2024).

Les efforts visant à atténuer ces biais comprennent le rééchantillonnage des ensembles de données, l'entraînement conscient de l'équité et les techniques d'adversarial debiasing. Cependant, ces approches nécessitent de vastes corpus de langues africaines, qui restent rares.

## 2.4 Défis de la tokenisation et efficacité du NLP

Les inefficacités de la tokenisation ont un impact significatif sur les applications NLP dans les soins de santé africains. Les langues africaines, particulièrement celles avec des structures agglutinantes, nécessitent plus de tokens par phrase que l'anglais, augmentant les coûts computationnels et réduisant la fluidité de la traduction (Gallegos et al., 2024). Les principales conclusions incluent :

Une évaluation de Masakhane-MT a révélé que le modèle mT5 de Google segmentait incorrectement les textes médicaux en swahili, réduisant les scores BLEU de 18 % (Orife et al., 2020).

La tokenisation des sous-mots d'AfromT avait un taux d'erreur de segmentation 23% plus élevé pour les termes médicaux africains par rapport aux langues à ressources élevées.

Les traductions en yoruba et en igbo de NLLB-Seed présentaient 36 % d'erreurs de segmentation de mots de plus que celles en anglais et en français, réduisant ainsi leur utilisabilité pour le traitement de textes cliniques (Costa-jussà, 2022).

Ces erreurs contribuent aux inefficacités des modèles d'IA, affectant en fin de compte les applications de santé dans le monde réel.

## 2.5 Représentation linguistique dans les modèles existants

Bien que les modèles multilingues récents aient amélioré la prise en charge des langues africaines, il subsiste une dépendance excessive à un petit sous-ensemble — principalement le swahili, le yoruba, le haoussa et l'amharique. Cette revue met en lumière le fait que même ces langues mieux représentées souffrent d'une mauvaise couverture de la terminologie médicale, de problèmes d'adaptation de domaine et d'erreurs de tokenisation. Pendant ce temps, des dizaines de langues largement parlées, telles que le shona, le krio, le tigrinya et le luganda, sont soit absentes, soit mal desservies par les modèles et corpus actuels. Les efforts visant à accroître la diversité des ensembles de données doivent aller au-delà du nombre de langues pour inclure une représentation équilibrée et spécifique aux domaines dans les régions et les communautés.

## 2.6 Cas d'utilisation : l'IA dans les soins de santé en Afrique :

Les applications NLP basées sur l’IA dans les soins de santé africains sont prometteuses, mais nécessitent une adaptation aux contextes linguistiques et culturels. Parmi les exemples clés, on trouve :

Étude de cas : Ubenwa AI – Analyse des pleurs des nourrissons pour l'asphyxie à la naissance : Ubenwa AI, une startup nigériane, applique l'apprentissage automatique pour analyser les pleurs des nourrissons afin de permettre un diagnostic précoce de l'asphyxie à la naissance, une cause majeure de mortalité néonatale. Le modèle d'IA, entraîné sur un jeu de données de plus de 2 000 cas diagnostiqués cliniquement, a atteint une sensibilité de 85 % et une spécificité de 89 % (Onu et al., 2017). Toutefois :

Les performances ont chuté de manière significative lors de l'analyse des pleurs en pidgin nigérian et en haoussa en raison de l'entraînement des outils de TAL centré sur l'anglais.

Le manque de diversité linguistique dans les données d'entraînement a limité son efficacité auprès des populations africaines multilingues.

Cela souligne la nécessité de modèles d'IA adaptés culturellement dans le domaine de la santé.

Traduction automatique dans les textes médicaux La traduction automatique joue un rôle crucial dans la diffusion des connaissances médicales au sein des communautés linguistiques africaines. Toutefois :

Les évaluations du score BLEU ont révélé un écart de performance de 44% dans les traductions médicales pour les langues africaines par rapport aux langues européennes (Costa-jussà, 2022).

AfromT a amélioré l'exactitude de la traduction mais présentait encore un taux d'erreur 25 % plus élevé pour les terminologies médicales complexes que les langues bien dotées (Iyamu, 2024).

Étude de cas : Échecs de traduction dans les messages de santé publique lors de l'épidémie d'Ebola (2014–2016) et de la pandémie de COVID-19, les erreurs de traduction dans les avis de santé ont conduit à la désinformation :

Pendant l'épidémie d'Ebola (2014–2016) et la pandémie de COVID-19, les barrières linguistiques ont considérablement entravé une communication efficace. Translators without Borders a rapporté que plus de 90 langues étaient parlées dans les régions touchées, nécessitant des traductions précises des messages de santé dans des langues locales telles que le Krio, le Hausa et le Themne (without Borders, 2015). Bien que des outils de traduction automatique tels que Google Translate aient été utilisés, leurs limitations avec les langues locales ont souvent causé de la confusion. Pour atténuer cela, Translators without Borders et ses partenaires ont traduit plus de 100 documents liés à Ebola dans 30 langues locales, améliorant ainsi la clarté et la pertinence culturelle des campagnes de santé (sans frontières, 2015).

Les avis sanitaires COVID-19 traduits par mT5 en igbo contenaient 29 % d'inexactitudes lexicales, ce qui a nui à la compréhension par le public des mesures de sécurité (Orife et al., 2020).

Ces échecs soulignent l'importance de l'adaptation spécifique au domaine dans les modèles de TALN.

## 2.7 Résumé et orientations futures

Cette revue de la littérature met en évidence à la fois les avancées et les défis persistants du TAL multilingue pour les soins de santé africains. Les principales conclusions incluent :

Les cadres de traitement automatique du langage naturel africains (Masakhane, NLLB, AfromT) ont amélioré la traduction linguistique mais restent insuffisants pour les applications de santé en raison des limitations des jeux de données.

Les inefficacités de la tokenisation et les biais des ensembles de données entravent la précision de la traduction et les performances de l’IA dans les contextes médicaux.

Les applications d'IA telles que Ubenwa et les chatbots médicaux montrent des promesses mais nécessitent une adaptation linguistique et culturelle pour un déploiement efficace.

Les recherches futures doivent privilégier:

Développer des ensembles de données médicales spécifiques au domaine pour les langues africaines.

Développement de techniques de tokenisation adaptées aux structures linguistiques africaines.

Améliorer les cadres d’équité et d’explicabilité pour l’IA des soins de santé.

En s’attaquant à ces limites, le NLP peut soutenir des solutions de soins de santé équitables et fiables basées sur l’IA en Afrique.

## 3 Méthodologie

## 3.1 Approche et portée de la recherche

Cette étude adopte une revue systématique de la littérature et une évaluation empirique pour évaluer les performances, l'équité et l'explicabilité des modèles de TAL multilingues appliqués à la santé en Afrique. L'accent principal est mis sur les défis de la représentation linguistique, de la précision de la traduction et de l'adaptation du domaine pour les langues africaines à faibles ressources.

Pour atteindre cet objectif, nous avons analysé plus de 30 articles évalués par des pairs, rapports techniques et jeux de données liés au traitement automatique des langues multilingues, à l'atténuation des biais et à la modélisation linguistique spécifique au domaine dans le secteur de la santé. La recherche examine trois domaines clés :

Biais et équité dans le TALN pour les langues africaines : Examen des déséquilibres des ensembles de données, des problèmes de tokenisation et des disparités linguistiques qui affectent les applications d’IA en santé.

Traduction automatique et reconnaissance d'entités nommées (NER): Évaluation des performances de Masakhane-MT, Masakhane-NER, AfromT et NLLB-Seed dans le traitement de textes médicaux pour les langues africaines.

Explicabilité et confiance dans les soins de santé pilotés par l’IA : Analyse des techniques d’interprétabilité basées sur SHAP et de leur applicabilité au TALN de santé pour les contextes africains.

Cette recherche n'introduit pas de nouveaux modèles ou jeux de données, mais synthétise les résultats de la littérature et des évaluations existantes pour fournir une vue d'ensemble complète des outils de TAL multilingues dans le domaine de la santé en Afrique. En identifiant les limites actuelles et les améliorations potentielles, il offre des informations pratiques qui éclairent les priorités de recherche futures, en particulier en ce qui concerne la création de jeux de données et le développement de modèles collaboratifs adaptés à des domaines et des langues de soins de santé spécifiques.

## 3.2 Collecte de données et sélection de modèles NLP

Pour évaluer les modèles de TALN multilingues pour les applications de santé, nous analysons les ensembles de données disponibles publiquement et les résultats de référence des principales initiatives de recherche en IA et en TALN. L'étude comprend à la fois des modèles à usage général et des modèles spécifiques à un domaine.

## 3.2.1 Modèles de TAL Multilingues Évalués

Les modèles suivants ont été sélectionnés en fonction de leur pertinence pour le traitement du langage et les applications de santé en Afrique:

Le modèle No Language Left Behind de Meta IA (NLLB-Seed et NLLB-MD) : Évalué à l'aide du banc d'essai Flores-200, en se concentrant sur la qualité de traduction et l'équité linguistique (Costa-jussà, 2022).

Masakhane-MT : Un projet piloté par la communauté pour améliorer la traduction automatique des langues africaines, évalué pour l'adaptation de textes médicaux (Orife et al., 2020).

Masakhane-NER : une initiative de reconnaissance d'entités nommées (NER) évaluée pour l'extraction de termes médicaux en swahili, yoruba et haoussa (Adelani et al., 2021).

AfromT : Un cadre de traduction spécifique au domaine développé pour améliorer les traductions médicales et scientifiques africaines (Iyamu, 2024).

mT5 et DeepSeek: modèles multilingues à usage général examinés pour leurs performances sur les traductions de soins de santé en Afrique (Bapna et Firat, 2022).

## 3.2.2 Ensembles de données utilisés

L'évaluation utilise des jeux de données établis en TAL couvrant les langues africaines, avec un accent sur les applications médicales et scientifiques :

Flores-200 : Un jeu de données d'évaluation multilingue couvrant plus de 40 000 directions de traduction, incluant des langues africaines (Costa-jussà, 2022).

NLLB-Seed : Un jeu de données conçu pour l'entraînement de modèles de TA pour langues peu dotées, contenant des textes médicaux africains traduits par des humains (Costa-jussà, 2022).

Corpus Masakhane-NER : ensembles de données annotés pour la reconnaissance d'entités nommées en swahili, haoussa et yoruba, utilisés pour les évaluations de la NLP médicale (Adelani et al., 2021).

Corpus parallèle AfromT : Un jeu de données de traduction médicale développé pour la recherche en TAL dans le domaine de la santé en Afrique (Iyamu, 2024).

Toxicity-200 : un ensemble de données conçu pour détecter et évaluer les traductions toxiques dans 200 langues, assurant un déploiement éthique de l'IA dans les soins de santé africains (Costa-jussà, 2022).

Ces ensembles de données accessibles au public permettent une comparaison entre plusieurs modèles en révélant les erreurs de traduction, les biais linguistiques et les lacunes d’adaptation de domaine dans le TALN médical africain. L'évaluation se concentre principalement sur les applications médicales et scientifiques, le swahili, le yoruba et le haoussa étant les langues les plus testées en raison de la disponibilité de corpus annotés. Parmi ceux-ci, le swahili est le plus régulièrement représenté dans tous les benchmarks.

## 3.3 Métriques d'évaluation et cadre analytique

Cette étude adopte un cadre analytique complet à trois volets pour évaluer les modèles de TAL pour des applications de santé en Afrique. Le cadre se concentre sur:

Qualité de traduction : Mesurée à l'aide des scores BLEU pour évaluer l'exactitude des modèles tels que NLLB-Seed, AfromT et Masakhane-MT.

Biais et équité : Évalués par les taux de mauvaise classification, les déséquilibres des ensembles de données et le marquage de la toxicité dans les langues africaines.

Explicabilité : Évaluée en explorant le potentiel des méthodes basées sur SHAP pour améliorer la transparence et la confiance dans le TAL médical.

Les constatations détaillées et les analyses comparatives fondées sur ce cadre sont présentées à la section 5.

## 3.4 Limites de l'étude

Bien que cette étude fournisse des informations précieuses sur les applications multilingues du TALN pour les soins de santé en Afrique, plusieurs limites subsistent:

Les ensembles de données NLP médicales africaines sont rares, avec moins de 1% des corpus accessibles au public couvrant les textes médicaux africains (Nekoto et al., 2020).

Contraintes computationnelles : L'accès limité aux clusters de GPU restreint l'entraînement des LLM sur les langues africaines peu dotées (Khanuja, 2023).

Limites éthiques et politiques : Les cadres de gouvernance de l'IA existants n'abordent pas pleinement l'équité linguistique dans les applications médicales de l'IA en Afrique (Birhane, 2021).

Les recherches futures devraient se concentrer sur l’expansion des corpus spécifiques au domaine, l’amélioration des techniques de tokenisation et l’intégration de cadres d’explicabilité pour améliorer la confiance dans les applications de soins de santé pilotées par l’IA.

## 4 Conclusion

Cette méthodologie offre une approche structurée pour évaluer les modèles de traitement automatique du langage naturel multilingues pour la santé en Afrique. En analysant le biais, l’exactitude de la traduction et l’explicabilité à travers divers modèles et ensembles de données, l’étude identifie les lacunes critiques et propose des orientations futures pour améliorer les solutions de soins de santé basées sur l’IA pour les langues africaines à faibles ressources.

## 5 Évaluation et constatations

## 5.1 Résumé de la performance MT et NER

Un aperçu du rendement des modèles MT et NER est présenté au tableau A1 (voir l’annexe 5.4). Ce résumé est basé sur les scores BLEU, les taux de mauvaise classification et les limitations spécifiques au domaine, et couvre les modèles Masakhane-MT, NLLB-Seed, AfromT et Masakhane-NER. Une interprétation détaillée suit dans les sous-sections ci-dessous.

## 5.2 Métriques et analyse d'évaluation

Pour évaluer la performance, l'équité et la transparence des modèles de TAL multilingues dans les soins de santé africains, nous avons appliqué un cadre multimétrique. Cela inclut l'évaluation de la qualité de la traduction à l'aide des scores BLEU, l'évaluation des biais dans les sorties des modèles et l'interprétabilité grâce aux méthodes d'explicabilité basées sur SHAP. Le tableau A1 de l'annexe 5.4 donne un aperçu comparatif de la performance du modèle, en mettant l'accent sur Masakhane-MT, NLLB-Seed, AfromT et Masakhane-NER en swahili, en haoussa, en yoruba et en igbo.

De plus, le manque d'infrastructure régionale pour l'entraînement de modèles à grande échelle continue de limiter l'innovation. La plupart des institutions de recherche africaines n'ont pas accès à des grappes de GPU ou à une puissance de calcul suffisante pour ajuster ou même évaluer des grands modèles de langage sur des données de santé. Le cloud computing reste prohibitivement coûteux dans de nombreux pays. En outre, les cadres éthiques pour le développement et le déploiement du TAL dans le domaine de la santé restent sous-développés. L'absence de politiques nationales d'éthique de l'IA qui tiennent compte de l'inclusion linguistique et de l'équité en matière de soins de santé pose des risques d'utilisation inappropriée des modèles. Cette lacune en matière de politique et d’application sape la confiance du public et entrave l’adoption à grande échelle d’outils basés sur l’IA dans les milieux cliniques africains.

## 5.2.1 Qualité de la traduction et scores BLEU

La précision de la traduction est essentielle dans les contextes médicaux, où les erreurs peuvent conduire à des diagnostics erronés ou à un traitement inapproprié. Les modèles évalués montrent une variation considérable des performances:

NLLB-Seed a obtenu un score BLEU 44 % plus faible pour les textes médicaux africains par rapport aux sorties dans les langues européennes, indiquant des défis en matière d'adaptation de domaine et de sensibilité aux dialectes (Costa-jussà, 2022).

AfromT a surpassé Google Translate de 19 % dans la traduction de textes médicaux en swahili, haoussa et igbo, mais reste en deçà de 25 % par rapport aux références humaines, en particulier pour les termes médicaux complexes (Iyamu, 2024).

Masakhane-MT a enregistré des scores BLEU inférieurs à 25, luttant contre la complexité morphologique et le vocabulaire spécialisé dans les tâches de traduction médicale (Orife et al., 2020).

Ces résultats confirment que les modèles actuels nécessitent un ajustement spécifique au domaine pour améliorer la fiabilité de la traduction dans les contextes de santé africains.

## 5.2.2 Évaluations du biais et de l'équité

Les biais dans les modèles de TALN entraînés sur des ensembles de données principalement occidentaux posent des risques importants pour les applications de santé africaines. Les observations clés incluent :

Masakhane-NER a mal classé 42 % des entités médicales en swahili, en yoruba et en haoussa en raison de corpus annotés limités et d’un étiquetage incohérent des entités (Adelani et al., 2021).

Les systèmes d'IA de diagnostic entraînés sur des jeux de données en anglais ont présenté un taux d'erreur de diagnostic supérieur de 30 % lors d'interactions en langues africaines, ce qui met en évidence un écart critique en matière d'équité (Khanuja, 2023).

Le mécanisme de détection de toxicité de NLLB a signalé de manière disproportionnée les traductions en langues africaines comme non sûres, reflétant un biais culturel et linguistique dans les métriques d'évaluation (Organisation mondiale de la Santé, 2024).

Pour remédier à ces disparités, il est essentiel d'intégrer des méthodes d'entraînement sensibles à l'équité, des pratiques d'annotation culturellement alignées et des jeux de données africains représentatifs, tant dans l'entraînement que dans l'évaluation des modèles.

## 5.2.3 Métriques d'explicabilité et de confiance

Dans les contextes cliniques, l'explicabilité est vitale pour construire la confiance dans les décisions assistées par l'IA. Cependant, de nombreux systèmes NLP fonctionnent comme des modèles de boîte noire avec une transparence limitée. Nos résultats montrent:

Les cadres d'interprétabilité basés sur SHAP peuvent augmenter la fiabilité des modèles, mais leur application aux langues africaines reste peu testée et mal localisée (Lundberg, 2017).

Les dialogueurs médicaux entraînés sur des jeux de données en anglais ont échoué à 50 % des critères d'évaluation de la confiance lorsqu'ils répondaient dans des langues africaines comme l'igbo et le pidgin nigérian, souvent incapables de clarifier comment les conclusions diagnostiques étaient atteintes (Khanuja, 2023).

Malgré une sensibilité de 85% et une spécificité de 89%, l'outil d'analyse des pleurs des nourrissons d'Ubenwa a été rejeté par les cliniciens de certains hôpitaux nigérians en raison de sa logique de décision opaque et de son manque d'explication contextuelle (Onu et al., 2017).

Les résultats soulignent l'importance de développer des mécanismes de transparence adaptés aux langues africaines, tels que des cadres d'explicabilité adaptés sur le plan linguistique, afin de garantir que les recommandations médicales générées par l'IA puissent être fiables pour les professionnels de la santé.

## 5.3 Limites de l'étude

Malgré les précieuses informations tirées de l'évaluation des modèles de TAL multilingues dans le domaine de la santé en Afrique, plusieurs limites clés persistent :

Écarts dans les jeux de données : Moins de 1 % des corpus NLP publics contiennent des textes médicaux africains, limitant l'entraînement et l'évaluation efficaces des modèles (Nekoto et al., 2020).

Contraintes computationnelles : De nombreuses institutions africaines manquent d'un accès fiable aux ressources informatiques de haute performance nécessaires à l'entraînement et à l'ajustement fin de grands modèles multilingues. La dépendance vis-à-vis des services cloud externes suscite des inquiétudes quant aux coûts, à la sécurité des données et à la souveraineté (Khanuja, 2023).

Les lacunes éthiques et politiques : les cadres de gouvernance locale de l'IA traitant de l'équité linguistique, du consentement des données et de la responsabilité dans le TAL en santé sont sous-développés. Ce vide réglementaire complique le déploiement éthique des solutions d'IA dans des contextes médicaux sensibles (Birhane, 2021).

Pour surmonter ces défis, il faut élargir les ensembles de données médicales en langue africaine, améliorer l'accessibilité de l'infrastructure informatique et élaborer des cadres éthiques et politiques spécifiques au contexte adaptés à la diversité linguistique et aux soins de santé du continent.

## 5.4 Principales constatations et orientations futures de la recherche

Cette évaluation met en lumière les opportunités et les défis liés à l'application du TAL multilingue aux soins de santé en Afrique. Les principales conclusions incluent :

Les modèles actuels de TAL exhibent des erreurs de traduction significatives dans les contextes médicaux africains, nécessitant un ajustement spécifique au domaine.

Les biais dans les ensembles de données d'entraînement entraînent des disparités dans la précision diagnostique et la fiabilité de la traduction, nécessitant des cadres de TALN conscients de l'équité.

Les défis d’explicabilité entravent l’adoption d’outils de soins de santé basés sur l’IA, soulignant le besoin de techniques d’interprétabilité adaptées linguistiquement et culturellement.

Élargir l'évaluation et le développement aux langues africaines sous-représentées comme le fon, le krio, le wolof et le tigrinya, au-delà du swahili et du yoruba couramment étudiés, afin d'améliorer la généralisabilité et l'inclusivité des systèmes de TAL.

Des recherches futures devraient se concentrer sur :

Élargissement des jeux de données médicaux en langues africaines pour améliorer l'apprentissage en TALN.

Élaboration de stratégies d'atténuation des biais qui traitent des disparités linguistiques dans les modèles d'IA.

Créer des cadres de transparence de l'IA culturellement adaptés pour renforcer la confiance dans les applications médicales de TAL.

En relevant ces défis, le TALN a le potentiel d'améliorer significativement l'accessibilité et l'équité des soins de santé à travers les communautés linguistiques diverses de l'Afrique.

## Références

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, and 42 others. 2021. Masakhaner: Named entity recognition for african languages. AfricaNLP Workshop at EACL 2021.

Ankur Bapna and Orhan Firat. 2022. Scaling large multilingual models: Tokenization challenges and data scarcity. arXiv preprint arXiv:2202.04017.

Abeba Birhane. 2021. Algorithmic injustice: A relational ethics approach. Patterns, 2(2):100205.

Rishi Bommasani, Drew A. Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S. Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, Erik Brynjolfsson, Shyamal Buch, Dallas Card, Rodrigo Castellon, Niladri Chatterji, Annie Chen, Kathleen Creel, Jared Quincy Davis, Dora Demszky, and 96 others. 2021. On the opportunities and risks of foundation models. Center for Research on Foundation Models.

Marta R. et al. Costa-jussà. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Chris C. Emezue and Bonaventure F. P. Dossou. 2020. Lanfrica: A participatory approach to documenting machine translation research on african languages. arXiv preprint, arXiv:2008.07302.

Isabel O. Gallegos, Ryan A. Rossi, Joe Barrow, Md Mehrab Tanjim, Sungchul Kim, Franck Dernoncourt, Tong Yu, Ruiyi Zhang, and Nesreen K. Ahmed. 2024. Bias and fairness in large language models: A survey. Computational Linguistics, 50(3):1097–1179.

Raphael Iyamu. 2024. Machine translation and nlp tools: Developing and refining language technologies for african languages. International Journal for Multidisciplinary Research (IJFMR). University of Florida.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Talukdar Khanuja, Ruder. 2023. Evaluating the diversity, equity and inclusion of nlp technology: A case study for indian languages. Findings of the Association for Computational Linguistics: EACL.

Lee Lundberg. 2017. A unified approach to interpreting model predictions. In Proceedings of the 31st Conference on Neural Information Processing Systems.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020.

Charles C. Onu, Innocent Udeogu, Eyenimi Ndiomu, Urbain Kengni, Doina Precup, and Guilherme M. Sant'Anna a. 2017. Ubenwa: Cry-based diagnosis of birth asphyxia. In Proceedings of the 31st Conference on Neural Information Processing Systems.

Iroro Fred Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, and 6 others. 2020. Masakhane - machine translation for africa. In Proceedings of the International Conference on Learning Representations.

Translators without Borders. 2015. Words of relief – ebola crisis learning review.

World Health Organization. 2024. Who ethics and governance of artificial intelligence for health: Guidance on large multi-modal models.

## Annexe A. Résumé des performances des modèles MT et NER

Tableau A1 : Comparaison des performances des modèles de TA et de NER sur des jeux de données de santé africains.

p09-01.png

Tableau A1 : Comparaison des performances des modèles de TA et de NER sur des jeux de données de santé africains.
