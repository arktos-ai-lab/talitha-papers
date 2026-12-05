> Machine translation (fr) of "Yankari: Monolingual Yoruba Dataset" by Maro Akpobi, https://aclanthology.org/2025.africanlp-1.1/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Yankari : jeu de données monolingue yoruba

Maro Akpobi

**Affiliations**  
Maro Akpobi  
African Center for Language Preservation  


## Résumé

Cet article présente Yankari, un ensemble de données monolingue à grande échelle pour la langue yoruba, visant à combler le fossé critique en matière de ressources de traitement du langage naturel (NLP) pour cette importante langue ouest-africaine. Malgré le fait d'être parlée par plus de 30 millions de personnes, le Yoruba a été sévèrement sous-représenté dans la recherche et les applications en TALN. Nous détaillons notre méthodologie pour créer cet ensemble de données, qui comprend une sélection minutieuse des sources, un contrôle de qualité automatisé et des processus rigoureux de nettoyage des données. L'ensemble de données Yankari comprend 51 407 documents provenant de 13 sources diverses, totalisant plus de 30 millions de tokens. Notre approche se concentre sur des pratiques éthiques de collecte de données, en évitant les sources problématiques et en abordant les problèmes courants dans les ensembles de données existants. Nous fournissons des évaluations automatisées approfondies de l'ensemble de données, démontrant sa qualité par rapport aux ressources existantes. L'ensemble de données Yankari représente une avancée significative dans les ressources de la langue Yoruba, fournissant une base pour le développement de modèles de TALN plus précis, soutenant les études linguistiques comparatives et contribuant à l'accessibilité numérique de la langue Yoruba.

## 1 Introduction

Le traitement du langage naturel (NLP) a fait d’énormes progrès ces dernières années, mais ces progrès ont principalement bénéficié aux langues à ressources élevées, laissant de nombreuses langues africaines, y compris le yoruba, sous-représentées dans la recherche et les applications NLP. Cet article présente Yankari, un ensemble de données monolingues de grande envergure et de haute qualité pour le yoruba, une langue parlée par plus de 30 millions de personnes en Afrique de l'Ouest. Malgré sa population importante de locuteurs, le yoruba a longtemps souffert d'un manque de ressources linguistiques complètes et éthiquement sourcées, adaptées aux tâches modernes de TALN.

Yankari comble cette lacune critique en fournissant un corpus soigneusement sélectionné de 51 407 documents provenant de 13 sources diverses, totalisant plus de 30 millions de tokens. Notre méthodologie privilégie la collecte de données éthiques, le contrôle rigoureux de la qualité et la préservation de l’authenticité linguistique. En évitant les sources problématiques telles que les textes religieux et le contenu traduit par des machines, Yankari offre un échantillon plus équilibré et représentatif de l'utilisation contemporaine de la langue Yoruba.

Ce document détaille notre pipeline de collecte et de traitement des données, discute des défis rencontrés dans la création de ressources pour les langues à faibles ressources, et fournit une analyse approfondie de la composition de l'ensemble de données et des biais potentiels. Nous offrons également un aperçu des considérations éthiques entourant la création et l'utilisation de telles ressources. Grâce à Yankari, nous visons à faciliter le développement de modèles de TALN plus précis et culturellement appropriés pour le yoruba, à contribuer à la préservation de la diversité linguistique à l’ère numérique et à fournir une approche reproductible pour la création d’ensembles de données de haute qualité pour d’autres langues à faibles ressources.

À notre connaissance, Yankari représente la première ressource monolingue de domaine non religieux à grande échelle créée spécifiquement pour le yoruba. Ce travail fournit non seulement un atout précieux pour le Yoruba NLP, mais offre également une approche reproductible pour le développement d'ensembles de données similaires pour d'autres langues à faibles ressources.

p02-01.png

Tableau 1: Sources de données pour l'ensemble de données Yankari.

## 2 Travaux connexes

Cette section examine les ressources existantes pour le Yoruba NLP, en soulignant leurs limites et la nécessité d'un ensemble de données Yoruba complet et éthique.

## 2.1 Ensembles de données monolingues en yoruba

## 2.1.1 Texte Yorùbá C3

Alabi et al. (2020) ont présenté le texte Yorùbá C3, compilé à partir de diverses sources Web, notamment la Bible, JW300 (Agić et Vulić, 2019), des livres, des articles de presse et Wikipedia. Bien que de large portée, cet ensemble de données est fortement biaisé vers le contenu religieux, en particulier le christianisme. Ce biais limite considérablement son utilité pour les tâches de NLG nécessitant un texte équilibré et diversifié. De plus, l'inclusion des données JW300 soulève de sérieuses préoccupations éthiques et juridiques. Hutchinson (2024) souligne que les Témoins de Jéhovah ont explicitement interdit l'utilisation de leurs données dans la recherche en TAL, rendant l'utilisation continue de JW300 non seulement éthiquement discutable mais potentiellement illégale.

## 2.1.2 MENYO-20k

Adelani et al. (2021) ont développé MENYO-20k, un corpus multilingue anglais-yoruba principalement destiné aux tâches de traduction automatique. Bien qu'il offre un contenu plus diversifié, sa taille relativement petite de 20 100 phrases et son accent sur la traduction plutôt que sur la génération de textes monolingues limitent son applicabilité aux tâches de NLG à grande échelle.

## 2.2 Ensembles de données multilingues incluant le yoruba

## 2.2.1 Ensemble de données Wura

L’ensemble de données Wura, développé par Oladipo et coll. (2023), est un ensemble de données multilingues contenant environ 68 000 documents en yoruba. Il intègre du contenu issu de JW300 et de Wikipedia, héritant de biais et de problèmes éthiques similaires à ceux de Yorùbá Text C3. Notre inspection manuelle de l’ensemble de données de Wura a révélé des problèmes de qualité critiques qui n’avaient pas été signalés auparavant, notamment des erreurs de formatage et un contenu inapproprié.

## 2.2.2 Grands corpus web-crawlés

Les ensembles de données multilingues tels que mC4, OSCAR et le Afriberta-Corpus incluent également du contenu en yoruba. Cependant, ces ensembles de données souffrent souvent de bruit, de mauvais formatage et de diversité limitée des sources. Ogueji et al. (2021) ont utilisé le Afriberta-Corpus, qui source principalement des données de la BBC News et de Common Crawl, aboutissant à un ensemble de données manquant de diversité de domaine nécessaire pour une NLG robuste.

Nguyen et al. (2023) ont introduit CulturaX, couvrant 167 langues. Cependant, son sous-ensemble Yoruba présentait un taux de duplication alarmant de 24,48 % et contenait des pages traduites par machine, des faux positifs dans la détection des langues et une quantité importante de texte religieux.

## 2.3 Efforts multilingues à grande échelle pour les langues africaines

Le projet Cheetah par Adebara et al. (2024) se concentre sur la génération de langage naturel pour 517 langues africaines, y compris le yoruba. Ce projet ambitieux utilise des corpus existants provenant de diverses sources, notamment OSCAR (Ortiz Suárez et al., 2020), CC-100 (Conneau et al., 2020), Afriberta-Corpus (Ogueji et al., 2021), et mC4 (Xue et al., 2021).

Bien que Cheetah représente une étape significative vers l'amélioration des capacités de TAL pour les langues africaines, il fait face à des défis communs aux efforts multilingues à grande échelle. Ceux-ci incluent des problèmes potentiels de qualité des données, un biais envers certains domaines ou types de texte, et l'inclusion de contenu traduit par des machines.

## 2.4 Considérations éthiques dans l'utilisation des textes religieux

Les implications éthiques de l'utilisation de textes religieux dans le TALN, en particulier pour les langues à faibles ressources, sont profondes et souvent négligées. Hutchinson (2024) remet en question l'approche désinvolte de la communauté du TAL envers les textes sacrés, affirmant que la prévalence des textes chrétiens dans les jeux de données pour les langues peu dotées reflète un héritage du colonialisme et des travaux missionnaires. Cela crée un dilemme éthique où les technologies NLP risquent de devenir des agents involontaires de l’impérialisme culturel et du prosélytisme religieux.

## 3 Motivation pour Yankari

Compte tenu de ces limitations sévères et des préoccupations éthiques dans les ressources existantes, il est urgent de disposer d'un ensemble de données monolingues de haute qualité, diversifié et étendu en yoruba qui ne repose pas sur des sources restreintes ou problématiques. C'est ici qu'intervient Yankari, qui répond directement aux lacunes et aux problèmes éthiques laissés par les ensembles de données précédents.

Yankari vise à fournir un corpus à grande échelle et éthique qui représente un large éventail d'utilisations de la langue yoruba. En évitant les pièges des ensembles de données précédents, tels que la dépendance excessive aux textes religieux ou au contenu traduit par machine, Yankari cherche à offrir une représentation plus équilibrée et authentique de la langue yoruba. Cette approche s'aligne sur les récents appels de la communauté du TALN pour une création d'ensembles de données plus réfléchie et éthique, en particulier pour les langues à faibles ressources.

## 4 Méthodologie

Cette section détaille notre approche pour créer le jeu de données Yankari, y compris la collecte des données, le traitement, les étapes d'assurance qualité et l'analyse du corpus.

## 4.1 Collecte des données

Notre processus de collecte de données s'est concentré sur la collecte de contenu provenant de sources diverses et de haute qualité afin d'assurer un échantillon représentatif de l'utilisation contemporaine de la langue yoruba. Nous avons soigneusement sélectionné 13 sources, y compris des médias d'information, des blogs, des sites éducatifs et Wikipédia. Le tableau 1 donne un aperçu de ces sources et de leurs contributions à l'ensemble de données.

## 4.2 Analyse des ensembles de données existants

Pour informer notre processus de collecte et de curation des données, nous avons mené une analyse détaillée du jeu de données Wura (Oladipo et al., 2023). Notre enquête a révélé plusieurs problèmes critiques:

Répétition élevée: 18.01% de l'ensemble de données contient le mot 'asteroidi' (astéroïde), indiquant un biais significatif vers le contenu astronomique.

Duplication : Après suppression des doublons et nettoyage, il ne restait plus que 17 103 entrées uniques, représentant seulement 45 % de l’ensemble de données d’origine.

Problèmes de qualité : Nous avons trouvé des erreurs de formatage, du contenu inapproprié et des entrées dans des langues non Yoruba.

Ces résultats soulignent le besoin urgent de pratiques de conservation des données plus rigoureuses dans les ensembles de données linguistiques à faibles ressources. L'étude récente de Hernandez et al. (2022) sur les lois d'échelle et l'interprétabilité de l'apprentissage à partir de données répétées offre des perspectives précieuses qui ont influencé notre méthodologie. Leurs recherches approfondies révèlent que la répétition des données peut gravement entraver la performance du modèle, en particulier en perturbant l'équilibre entre la mémorisation et la généralisation. En outre, les données répétées peuvent entraver le développement de « têtes d'induction », qui sont essentielles pour l'apprentissage en contexte dans les grands modèles de langage. Plus important encore, leur travail met en lumière le rôle pivot que jouent les données d'entraînement de haute qualité dans l'efficacité des modèles de langage. Ces perspectives ont considérablement influencé notre approche rigoureuse pour le développement de Yankari, soulignant la nécessité critique de curation de données rigoureuse, de contrôle de qualité et de préservation de la diversité dans notre jeu de données.

## 4.3 Pipeline de traitement des données

Notre pipeline de traitement des données comportait plusieurs étapes clés :

## 4.3.1 Analyse syntaxique HTML et extraction de texte

Nous avons mis en œuvre un système de parsing HTML robuste utilisant BeautifulSoup pour extraire du texte propre à partir de pages web. Ce processus impliquait:

Supprimer tous les éléments de script et de style

Extraction de texte à partir de balises HTML pertinentes (par exemple, <p>, <h1>, <h2>, etc.)

Préserver la structure du document en maintenant les limites des paragraphes

Il est important de noter que, au-delà de l'analyse syntaxique structurelle de base, aucun filtrage spécifique au niveau de la phrase basé sur la présence ou l'absence de ponctuation terminale n'a été appliqué à ce stade, puisque l'objectif principal était de capturer le contenu textuel complet des éléments HTML pertinents identifiés.

## 4.3.2 Déduplication

Nous avons utilisé un processus de déduplication en deux étapes :

1. Correspondance exacte au niveau du document pour supprimer les pages Web en double

2. Détection de quasi-doublons au niveau des paragraphes en utilisant les techniques MinHash et Locality-Sensitive Hashing (LSH)

## 4.4 Statistiques de Corpus

Notre ensemble de données Yankari final se compose de :

Nombre total de documents : 51 407

Nombre total de jetons: 30,438,702

Jetons moyens par document: 592.11

## 4.5 Analyse de domaine

La distribution des domaines web dans notre corpus reflète les diverses sources que nous avons ciblées. Les 5 premiers domaines par nombre de documents sont:

1. yo.wikipedia.org: 32.70%

2. alaroye.org: 20.49%

3. www.bbc.com: 16.05%

4. www.awikonko.com.ng: 10.58%

5. yoruba.von.gov.ng: 4.94%

Cette distribution assure un équilibre entre le contenu encyclopédique, les actualités et les discussions culturelles, offrant une représentation complète de l'écrit yoruba à travers divers domaines.

## 4.6 Considérations éthiques et contenu exclu

Tout au long de notre collecte et de notre traitement des données, nous avons privilégié les considérations éthiques :

Nous avons explicitement retiré les données provenant de sources restreintes, telles que celles avec des conditions interdisant leur utilisation dans la recherche en TALN.

Nous avons filtré le contenu suspecté d'être traduit par machine afin de préserver l'authenticité linguistique. Il s'agissait principalement d'un processus manuel effectué par l'auteur, un locuteur natif du yoruba, lors de la vérification et de la revue des données. Les documents présentant un phrasé non naturel, des artefacts de traduction courants ou un contenu incompatible avec les caractéristiques des sources connues ont été exclus.

Nous avons supprimé du matériel inapproprié ou offensant pour assurer l'adéquation de l'ensemble de données à un large éventail d'applications. Il s'agissait également d'un processus de révision manuelle effectué par l'auteur. Les directives visaient à exclure les discours de haine, les contenus explicites pour adultes et autres matériaux généralement considérés comme inappropriés pour un jeu de données de recherche public.

Nous avons respecté les droits d'auteur et les droits de propriété intellectuelle. Le contenu provenait principalement de sites Web accessibles au public. Pour des sources comme Wikipedia, les licences ouvertes explicites (par exemple, CC-BY-SA) ont été suivies. Pour d'autres contenus de presse et de blogs publics sans licences explicites de redistribution, nous avons agi selon les principes d'utilisation équitable pour la recherche non commerciale, en fournissant une attribution claire via les URLs des sources. Il n'était pas possible de communiquer directement avec chaque source pour obtenir une permission explicite de redistribution en raison de l'ampleur de la collecte; il s'agit d'un défi reconnu dans la collecte de données à l'échelle du Web et il est noté comme une limitation.

Conformément à notre engagement en matière de transparence, nous reconnaissons que notre processus de filtrage de contenu peut avoir introduit certains biais:

L'élimination des textes très courts peut avoir affecté de manière disproportionnée certains types de contenu.

Notre concentration sur le yoruba standard a peut-être conduit à la sous-représentation des dialectes régionaux ou des expressions familières.

L'exclusion du contenu avec des caractères non yoruba pourrait avoir supprimé du contenu culturellement pertinent impliquant des changements de code ou des emprunts.

## 4.7 Format de sortie

Le jeu de données final est stocké au format JSONL, chaque ligne contenant un document JSON distinct avec les champs suivants :

text: Le contenu principal du document en yoruba.

url : L'URL d'origine à partir de laquelle le contenu a été extrait.

source: Un code indiquant la source du document.

Voici une entrée d'exemple :

p05-01.png

## 4.8 Assurance qualité

Pour garantir la plus haute qualité de notre ensemble de données :

Nous avons impliqué des locuteurs yoruba natifs dans le processus de nettoyage et de validation des données.

Nous avons effectué des vérifications ponctuelles régulières tout au long du pipeline de traitement des données.

Nous avons effectué un examen manuel final d'un sous-ensemble de données sélectionné au hasard pour vérifier sa qualité et son authenticité.

## 4.9 Limitations et biais potentiels

Nous reconnaissons les limitations et les biais potentiels suivants dans notre ensemble de données :

Biais d'Internet

Biais de la langue écrite

Biais de source

Biais temporel

Biais de standardisation

Ces limites mettent en évidence les domaines de travail futur et l'expansion de l'ensemble de données Yankari.

## 5 Limitations et considérations éthiques

Bien que l'ensemble de données Yankari représente une contribution significative aux ressources linguistiques yoruba pour le TALN, il est important de reconnaître ses limites et les considérations éthiques qui découlent de sa création et de son utilisation potentielle.

## 5.1 Biais de représentation

Langue parlée : L’ensemble de données n’inclut pas d’échantillons de yoruba parlé.

Variantes informelles: les sources Internet peuvent favoriser l'utilisation d'un langage plus formel.

Asymétrie démographique : L’accès à Internet et la création de contenu ne sont pas répartis uniformément parmi tous les groupes démographiques parlant le yoruba.

## 5.2 Défis de diacritisation

Ambiguité tonale: Des marques diacritiques incorrectes ou manquantes peuvent causer une ambiguïté.

Problèmes de standardisation : L'absence d'une norme universellement adoptée pour l'orthographe du yoruba peut entraîner des incohérences.

## 6 Conclusion

L'ensemble de données Yankari représente une avancée significative pour combler le manque de ressources pour le yoruba dans le traitement du langage naturel. En fournissant un corpus de grande envergure, de haute qualité et issu de sources éthiques, nous avons posé les bases pour faire progresser la recherche et les applications en traitement automatique du langage naturel dans cette importante langue d'Afrique de l'Ouest. Notre méthodologie rigoureuse, qui donne la priorité à la qualité des données, à la diversité et aux considérations éthiques, établit une nouvelle norme pour le développement de ressources linguistiques pour les langues à faibles ressources.

La création de Yankari met en lumière plusieurs défis critiques dans le développement de ressources de TAL pour des langues comme le yoruba, notamment la rareté de contenus en ligne diversifiés et de haute qualité, les complexités du traitement automatisé pour les langues disposant de peu d'outils TAL existants, et les considérations éthiques entourant la collecte de données et leur éventuelle mauvaise utilisation. En discutant de manière transparente de ces défis et de nos approches pour les relever, nous espérons contribuer à la conversation plus large sur le développement d'une IA responsable pour des langues et cultures diverses. Les travaux futurs se concentreront sur l'évaluation rigoureuse de l'utilité de Yankari dans diverses tâches NLP en aval, telles que la modélisation de langage, la traduction automatique et la classification de texte, y compris des analyses comparatives des performances par rapport à d'autres corpus Yoruba disponibles. De telles évaluations quantifieront davantage les avantages de la nature curatée de Yankari et de sa couverture diversifiée de domaines.

L'ensemble de données est disponible sur Hugging Face: https://huggingface.co/datasets/acflp/YANKARI

## Remerciements

Ce travail a été réalisé de manière indépendante. L'auteur n'a reçu aucune subvention spécifique d'un organisme de financement dans les secteurs public, commercial ou sans but lucratif pour la recherche décrite dans ce manuscrit.

## Références

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. Preprint, arXiv:2401.01053.

David Adelani et al. 2021. Menyo-20k: A multi-domain english - yoruba corpus for machine translation and domain adaptation. In Proceedings of the Fourth Workshop on Technologies for MT of Low Resource Languages.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Jesujoba Alabi et al. 2020. Massive vs. curated embeddings for low-resourced languages: The case of yorùbá and twi. In Proceedings of the 12th Language Resources and Evaluation Conference.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451.

Danny Hernandez, Tom Brown, Tom Conerly, Nova DasSarma, Dawn Drain, Sheer El-Showk, Nelson Elhage, Zac Hatfield-Dodds, Tom Henighan, Tristan Hume, Scott Johnston, Ben Mann, Chris Olah, Catherine Olsson, Dario Amodei, Nicholas Joseph, Jared Kaplan, and Sam McCandlish. 2022. Scaling laws and interpretability of learning from repeated data. Preprint, arXiv:2205.10487.

Ben Hutchinson. 2024. Modeling the sacred: Considerations when using religious texts in natural language processing. arXiv preprint arXiv:2404.14740.

Duc Minh Nguyen et al. 2023. Culturax: A cleaned, enormous, and multilingual dataset for large language models in 167 languages. arXiv preprint arXiv:2309.09400.

Kelechi Ogueji et al. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. arXiv preprint arXiv:2011.03823.

Adewale Oladipo et al. 2023. Wura: A multilingual dataset of african languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics.

Pedro Javier Ortiz Suárez, Laurent Romary, and Benoît Sagot. 2020. A monolingual approach to contextualized word embeddings for mid-resource languages. Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1703–1714.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. arXiv preprint arXiv:2010.11934.
